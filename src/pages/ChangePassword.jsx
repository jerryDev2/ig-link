import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://ig-link-backend.onrender.com/api/admin/change-password",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            oldPassword,
            newPassword,
          }),
        },
      );

      const result = await response.text();

      if (!response.ok) {
        setError(result || "Unable to change password.");
        return;
      }

      setMessage(result);
      setOldPassword("");
      setNewPassword("");

      setTimeout(() => {
        navigate("/adminbnhsy");
      }, 1500);
    } catch (error) {
      console.error(error);
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f5f5] flex items-center justify-center px-4 py-8 font-sans">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-[530px] rounded-md px-6 sm:px-12 py-8 sm:py-10 shadow-sm"
      >
        <h1 className="text-center text-2xl sm:text-3xl font-bold text-sky-600 mb-16">
          Sign In
        </h1>

        <div className="mb-4">
          <label className="block text-base sm:text-xl mb-3 text-gray-900">
            Old Password
          </label>

          <input
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-3 outline-none focus:border-sky-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-base sm:text-xl mb-3 text-gray-900">
            New Password
          </label>

          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-3 outline-none focus:border-sky-500"
            required
          />
        </div>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        {message && <p className="text-green-600 text-sm mb-4">{message}</p>}

        <Link
          to="/admin-login"
          className="block text-sky-600 text-base sm:text-xl mb-7 hover:underline"
        >
          Login Instead
        </Link>

        <button
          type="submit"
          disabled={loading}
          className="bg-sky-500 hover:bg-sky-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-md text-sm"
        >
          {loading ? "Changing Password..." : "Sign In"}
        </button>
      </form>
    </main>
  );
}

export default ChangePassword;
