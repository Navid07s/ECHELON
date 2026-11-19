import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  MessageSquare,
  FileText,
  Settings as SettingsIcon,
} from "lucide-react";
import Enquiries from "../Enquiries.jsx";
import ConfirmDialog from "../ConfirmDialog.jsx";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState("");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const fetchStats = async () => {
    try {
      const token = sessionStorage.getItem("adminToken");

      const response = await fetch("http://localhost:5000/api/contact", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load statistics");
      }

      const records = Array.isArray(result)
        ? result
        : result.data || result.contacts || [];

      setStats({
        total: records.length,
        new: records.filter((item) => item.status === "New").length,
        inProgress: records.filter((item) => item.status === "In Progress")
          .length,
        resolved: records.filter((item) => item.status === "Resolved").length,
      });
    } catch (error) {
      setStatsError(error.message);
    } finally {
      setStatsLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminData");
    window.location.href = "/admin/login";
  };

  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <img
          src="../Assets/images/Echelon-logo.png"
          alt="Echelon Logo"
          className="admin-login-logo"
        />
        <p>ADMIN PANEL</p>

        <nav>
          <a href="#overview">
            <LayoutDashboard size={18} />
            Overview
          </a>

          <a href="#enquiries">
            <MessageSquare size={18} />
            Enquiries
          </a>
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-header-left mt-3">
            <h2>Dashboard Overview</h2>
            <span>Welcome, Admin</span>
          </div>
          <div className="dashboard-header-right">
            <button
              onClick={() => setShowLogoutConfirm(true)}
              className="logout-button"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Enquiry Statistics */}
        <section className="dashboard-content" id="overview">
          <h1>Welcome to ECHELON Admin Dashboard</h1>
          <p>Manage your website, enquiries and content from here.</p>

          <h2>Enquiry Statistics</h2>

          {statsLoading ? (
            <p>Loading statistics...</p>
          ) : statsError ? (
            <p>{statsError}</p>
          ) : (
            <div className="dashboard-stats">
              <div className="stat-card">
                <h3>Total Enquiries</h3>
                <p>{stats.total}</p>
              </div>

              <div className="stat-card">
                <h3>New Enquiries</h3>
                <p>{stats.new}</p>
              </div>

              <div className="stat-card">
                <h3>In Progress</h3>
                <p>{stats.inProgress}</p>
              </div>

              <div className="stat-card">
                <h3>Resolved</h3>
                <p>{stats.resolved}</p>
              </div>
            </div>
          )}
        </section>

        {/* Enquiries */}
        <section className="dashboard-content" id="enquiries">
          <Enquiries onEnquiryChange={fetchStats} />
        </section>
      </main>

      <ConfirmDialog
        isOpen={showLogoutConfirm}
        title="Confirm Logout"
        message="Are you sure you want to logout from the admin panel?"
        confirmText="Logout"
        onCancel={() => setShowLogoutConfirm(false)}
        onConfirm={handleLogout}
      />
    </div>
  );
}

export default Dashboard;
