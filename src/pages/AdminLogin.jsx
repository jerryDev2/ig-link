import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin-login.css";

function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

 
const handleLogin = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const response = await fetch(
      "https://ig-link-backend.onrender.com/api/admin/login",
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      },
    );

    const message = await response.text();

    console.log("Status:", response.status);
    console.log("Message:", message);

    if (response.ok && message.trim() === "Admin login successful") {
        console.log("Navigating to admin dashboard...");
        const sessionResponse = await fetch(
          "https://ig-link-backend.onrender.com/api/admin/check-session",
          {
            method: "GET",
            credentials: "include",
          },
        );

        const sessionData = await sessionResponse.json();

        console.log("Session check:", sessionData);
      navigate("/adminbnhsy");
    } else {
      setError(message || "Incorrect admin password");
    }
  } catch (error) {
    console.error(error);
    setError("Unable to connect to the server.");
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="head">
      <form className="section" onSubmit={handleLogin}>
        <p className="text">Sign in</p>

        <div className="password">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            required
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <p className="forget">Forgot password?</p>

        <button className="short" type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}

export default AdminLogin;
