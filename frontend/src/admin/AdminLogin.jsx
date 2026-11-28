import { useState } from "react";
import { useNavigate } from "react-router-dom";
import echelonLogo from "../../Assets/images/Echelon-logo.png";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      sessionStorage.setItem("adminToken", data.token);
      sessionStorage.setItem("adminData", JSON.stringify(data.admin));

      navigate("/admin/dashboard");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 box-border bg-gradient-to-br from-[#101d35] to-[#1d3557] font-[Arial]">
      <div className="w-full max-w-[380px] bg-white rounded-xl overflow-hidden shadow-2xl flex flex-col items-center">
        <img
          src={echelonLogo}
          alt="Echelon Logo"
          className="w-[150px] h-[55px] object-contain mt-[25px] mb-[10px]"
        />

        <h2 className="w-full box-border m-0 px-[35px] pt-[35px] pb-[10px] text-center text-[25px] font-bold text-[#172b4d]">
          Admin Login
        </h2>

        <form
          onSubmit={handleLogin}
          className="w-full box-border px-[35px] pt-[25px] pb-[35px] flex flex-col gap-[18px]"
        >
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full box-border p-[14px_15px] border border-[#dce3ed] rounded-[7px] outline-none text-sm text-[#172b4d] focus:border-[#2878d0] focus:ring-[3px] focus:ring-[#2878d0]/15"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full box-border p-[14px_15px] border border-[#dce3ed] rounded-[7px] outline-none text-sm text-[#172b4d] focus:border-[#2878d0] focus:ring-[3px] focus:ring-[#2878d0]/15"
          />

          {error && <p className="m-0 text-[13px] text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="p-[14px] border-0 rounded-[7px] bg-[#2878d0] text-white text-[15px] font-semibold cursor-pointer transition-all duration-200 hover:bg-[#1c5fae] hover:-translate-y-px disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
