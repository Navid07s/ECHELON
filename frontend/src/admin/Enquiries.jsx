import { useState, useEffect } from "react";
import ConfirmDialog from "./ConfirmDialog";

function Enquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState(null);

  const [showStatusConfirm, setShowStatusConfirm] = useState(false);
  const [pendingStatus, setPendingStatus] = useState("");
  const [pendingEnquiryId, setPendingEnquiryId] = useState(null);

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
        body: JSON.stringify({ status: newStatus }),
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

      console.log("Status updated successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChangeClick = (id, newStatus) => {
    setPendingEnquiryId(id);
    setPendingStatus(newStatus);
    setShowStatusConfirm(true);
  };

  const handleDeleteClick = (id) => {
    setSelectedEnquiryId(id);
    setShowConfirm(true);
  };

  const handleConfirmStatusChange = async () => {
    if (!pendingEnquiryId || !pendingStatus) return;

    await handleStatusChange(pendingEnquiryId, pendingStatus);

    setShowStatusConfirm(false);
    setPendingEnquiryId(null);
    setPendingStatus("");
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

      setShowConfirm(false);
      setSelectedEnquiryId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="w-full">
      <h1 className="mb-6 text-2xl font-bold text-[#172b4d]">
        Enquiries Management
      </h1>

      {/* Loading */}
      {loading && <p className="py-5 text-[#64748b]">Loading enquiries...</p>}

      {/* Error */}
      {error && (
        <p className="my-4 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Enquiries Table */}
      {!loading && !error && (
        <div className="mt-6 overflow-x-auto rounded-xl bg-white p-4 shadow-sm md:p-6">
          <h2 className="mb-5 text-xl font-semibold text-[#172b4d]">
            Total Enquiries: {enquiries.length}
          </h2>

          <table className="w-full min-w-[850px] border-collapse text-left">
            <thead>
              <tr className="bg-[#f1f5f9] text-[#334155]">
                {[
                  "Name",
                  "Company",
                  "Email",
                  "Support Message",
                  "Status",
                  "Action",
                ].map((heading) => (
                  <th key={heading} className="p-3.5 text-[13px] font-semibold">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {enquiries.map((enquiry) => (
                <tr
                  key={enquiry._id}
                  className="border-b border-[#e5eaf1] text-[#475569] transition hover:bg-[#f8fafc]"
                >
                  <td className="p-3.5 text-[13px] align-top">
                    {enquiry.name}
                  </td>

                  <td className="p-3.5 text-[13px] align-top">
                    {enquiry.companyName}
                  </td>

                  <td className="p-3.5 text-[13px] align-top">
                    {enquiry.email}
                  </td>

                  <td className="max-w-[300px] whitespace-normal break-words p-3.5 text-[13px] align-top">
                    {enquiry.supportMessage}
                  </td>

                  <td className="p-3.5 align-top">
                    <select
                      value={enquiry.status}
                      onChange={(e) =>
                        handleStatusChangeClick(enquiry._id, e.target.value)
                      }
                      className="cursor-pointer rounded-md border border-[#cbd5e1] bg-white px-3 py-2 text-sm text-[#334155] outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>

                  <td className="p-3.5 align-top">
                    <button
                      onClick={() => handleDeleteClick(enquiry._id)}
                      className="rounded-md bg-red-600 px-3.5 py-2 text-[13px] font-semibold text-white transition hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {enquiries.length === 0 && (
            <p className="py-8 text-center text-sm text-[#64748b]">
              No enquiries found.
            </p>
          )}
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={showConfirm}
        onCancel={() => {
          setShowConfirm(false);
          setSelectedEnquiryId(null);
        }}
        onConfirm={handleConfirmDelete}
      />

      {/* Status Confirmation */}
      <ConfirmDialog
        isOpen={showStatusConfirm}
        title="Confirm Status Change"
        message={`Are you sure you want to change the status to ${pendingStatus}?`}
        confirmText="Update Status"
        onCancel={() => {
          setShowStatusConfirm(false);
          setPendingEnquiryId(null);
          setPendingStatus("");
        }}
        onConfirm={handleConfirmStatusChange}
      />
    </div>
  );
}

export default Enquiries;
