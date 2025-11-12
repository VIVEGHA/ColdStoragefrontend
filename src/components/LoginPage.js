import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/auth.css";
import background from "../asscets/log.jpg";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("https://coldstoragebackend.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Login successful!");
        localStorage.setItem("userToken", data.token); // store JWT
        localStorage.setItem("user", JSON.stringify(data.user)); // store user info
        navigate("/dashboard");
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      alert("❌ Server error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <h1>Welcome Back</h1>
        <p>Login to continue to your account</p>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p>
          Don’t have an account?{" "}
          <a href="/register" className="auth-link">
            Register
          </a>
        </p>
      </div>
      <div
        className="auth-right"
        style={{ backgroundImage: `url(${background})` }}
      ></div>
    </div>
  );
}
