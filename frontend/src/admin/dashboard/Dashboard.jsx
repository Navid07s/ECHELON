import { useEffect, useState } from "react";
import { LayoutDashboard, MessageSquare, LogOut } from "lucide-react";
import echelonLogo from "../../../Assets/images/Echelon-logo.png";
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

  useEffect(() => {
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

    fetchStats();
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminData");
    window.location.href = "/admin/login";
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f6fa] font-[Arial] md:flex-row">
      {/* Sidebar */}
      <aside className="flex w-full flex-col bg-[#101d35] px-5 py-6 text-white md:min-h-screen md:w-64 md:px-5 md:py-[30px]">
        <img
          src={echelonLogo}
          alt="Echelon Logo"
          className="mb-6 h-[55px] w-[150px] object-contain"
        />

        <p className="mb-6 text-[11px] tracking-[2px] text-[#8da0bd] md:mb-[45px]">
          ADMIN PANEL
        </p>

        <nav className="flex flex-row flex-wrap gap-2 md:flex-col">
          <a
            href="#overview"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-[#cbd5e1] transition hover:bg-[#243653] hover:text-white"
          >
            <LayoutDashboard size={18} />
            Overview
          </a>

          <a
            href="#enquiries"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-[#cbd5e1] transition hover:bg-[#243653] hover:text-white"
          >
            <MessageSquare size={18} />
            Enquiries
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">
        {/* Header */}
        <header className="flex min-h-[80px] flex-wrap items-center justify-between gap-3 border-b border-[#e5eaf1] bg-white px-5 py-4 md:px-[35px]">
          <div>
            <h2 className="text-xl font-semibold text-[#172b4d]">
              Dashboard Overview
            </h2>
            <span className="text-sm text-[#64748b]">Welcome, Admin</span>
          </div>

          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="flex items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-95"
          >
            <LogOut size={18} />
            Logout
          </button>
        </header>

        {/* Overview */}
        <section
          id="overview"
          className="scroll-mt-24 px-5 py-8 md:px-[35px] md:py-10"
        >
          <h1 className="mb-3 text-2xl font-bold text-[#172b4d] md:text-[28px]">
            Welcome to ECHELON Admin Dashboard
          </h1>

          <p className="mb-8 leading-relaxed text-[#64748b]">
            Review website enquiries and monitor their status.
          </p>

          <h2 className="mb-5 text-xl font-semibold text-[#172b4d]">
            Enquiry Statistics
          </h2>

          {statsLoading ? (
            <p className="text-[#64748b]">Loading statistics...</p>
          ) : statsError ? (
            <p className="text-red-600">{statsError}</p>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "Total Enquiries", value: stats.total },
                { title: "New Enquiries", value: stats.new },
                { title: "In Progress", value: stats.inProgress },
                { title: "Resolved", value: stats.resolved },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#e5eaf1] bg-white p-6 shadow-sm"
                >
                  <h3 className="mb-3 text-[13px] font-semibold text-[#64748b]">
                    {item.title}
                  </h3>

                  <p className="m-0 text-[28px] font-bold text-[#172b4d]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Enquiries */}
        <section
          id="enquiries"
          className="scroll-mt-24 px-5 py-8 md:px-[35px] md:py-10"
        >
          <Enquiries />
        </section>
      </main>

      {/* Logout Confirmation */}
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
