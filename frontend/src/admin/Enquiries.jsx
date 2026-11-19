import React, { useState, useEffect } from "react";
import ConfirmDialog from "./ConfirmDialog";

function Enquiries({ onEnquiryChange }) {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [showStatusConfirm, setShowStatusConfirm] = useState(false);
  const [pendingStatusChange, setPendingStatusChange] = useState(null);

  const totalEnquiries = enquiries.length;

  const newEnquiries = enquiries.filter((item) => item.status === "New").length;

  const inProgressEnquiries = enquiries.filter(
    (item) => item.status === "In Progress",
  ).length;

  const resolvedEnquiries = enquiries.filter(
    (item) => item.status === "Resolved",
  ).length;

  useEffect(() => {
    const fetchEnquiries = async () => {
      try {
        const token = sessionStorage.getItem("adminToken");

        const response = await fetch("http://localhost:5000/api/contact", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch enquiries");
        }

        setEnquiries(data.data || data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiries();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setError("");

      const token = sessionStorage.getItem("adminToken");

      const response = await fetch(`http://localhost:5000/api/contact/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: newStatus,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update status");
      }

      setEnquiries((currentEnquiries) =>
        currentEnquiries.map((enquiry) =>
          enquiry._id === id ? { ...enquiry, status: newStatus } : enquiry,
        ),
      );

      setSuccessMessage(`Enquiry status changed to ${newStatus} successfully!`);

      await onEnquiryChange();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const handleConfirmStatusChange = async () => {
    if (!pendingStatusChange) return;

    const success = await handleStatusChange(
      pendingStatusChange.id,
      pendingStatusChange.status,
    );

    if (success) {
      setShowStatusConfirm(false);
      setPendingStatusChange(null);
    }
  };

  const handleDeleteClick = (id) => {
    setSelectedEnquiryId(id);
    setShowConfirm(true);
  };

  const handleConfirmDelete = async () => {
    const id = selectedEnquiryId;

    if (!id) return;

    try {
      setError("");

      const token = sessionStorage.getItem("adminToken");

      const response = await fetch(`http://localhost:5000/api/contact/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setEnquiries((current) =>
        current.filter((enquiry) => enquiry._id !== id),
      );

      await onEnquiryChange();

      setShowConfirm(false);
      setSelectedEnquiryId(null);
      setSuccessMessage("Enquiry deleted successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Enquiries Management</h1>

      <div className="enquiry-stats">
        <div className="stat-card">
          <h3>Total Enquiries</h3>
          <p>{totalEnquiries}</p>
        </div>

        <div className="stat-card">
          <h3>New</h3>
          <p>{newEnquiries}</p>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <p>{inProgressEnquiries}</p>
        </div>

        <div className="stat-card">
          <h3>Resolved</h3>
          <p>{resolvedEnquiries}</p>
        </div>
      </div>

      {loading && <p>Loading enquiries...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {successMessage && (
        <div className="mt-5 mb-5 flex items-center gap-3 rounded-lg border border-green-300 bg-green-50 px-5 py-4 text-green-800 shadow-sm">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
            ✓
          </span>
          <p className="font-semibold">{successMessage}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="enquiries-table-container">
          <h2>Total Enquiries: {enquiries.length}</h2>

          <table className="enquiries-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Company</th>
                <th>Email</th>
                <th>Contact Number</th>
                <th>Support Message</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {enquiries.map((enquiry) => (
                <tr key={enquiry._id}>
                  <td>{enquiry.name}</td>
                  <td>{enquiry.companyName}</td>
                  <td>{enquiry.email}</td>
                  <td>{enquiry.contactNumber || "N/A"}</td>
                  <td>{enquiry.supportMessage}</td>
                  <td>
                    <select
                      value={enquiry.status}
                      onChange={(e) => {
                        setPendingStatusChange({
                          id: enquiry._id,
                          status: e.target.value,
                          previousStatus: enquiry.status,
                        });

                        setShowStatusConfirm(true);
                      }}
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                  <td>
                    <button onClick={() => handleDeleteClick(enquiry._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        isOpen={showConfirm}
        onCancel={() => {
          setShowConfirm(false);
          setSelectedEnquiryId(null);
        }}
        onConfirm={handleConfirmDelete}
      />
      <ConfirmDialog
        isOpen={showStatusConfirm}
        title="Confirm Status Change"
        message={`Are you sure you want to change the status to ${pendingStatusChange?.status}?`}
        confirmText="Yes, Update"
        onCancel={() => {
          setShowStatusConfirm(false);
          setPendingStatusChange(null);
        }}
        onConfirm={handleConfirmStatusChange}
      />
    </div>
  );
}

export default Enquiries;
