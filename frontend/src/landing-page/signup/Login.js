import React, { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser, demoLoginUser } from "../../services/AuthService";
import { DASHBOARD_URL } from "../../config/urls";
import "./Auth.css";

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const redirectToDashboard = (token) => {
    const target = token
      ? `${DASHBOARD_URL}/#token=${encodeURIComponent(token)}`
      : DASHBOARD_URL;
    setTimeout(() => {
      window.location.href = target;
    }, 800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setLoading(true);
      const res = await loginUser(user);
      setSuccess(res.data?.message || "Login Successful! Redirecting...");
      redirectToDashboard(res.data?.token);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError("");
    setSuccess("");
    try {
      setDemoLoading(true);
      const res = await demoLoginUser();
      setSuccess(res.data?.message || "Demo account ready! Redirecting...");
      redirectToDashboard(res.data?.token);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign in to demo account.");
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        <p>Access your simulated paper trading terminal</p>
        {success && <div className="success-message">{success}</div>}
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label className="auth-label" htmlFor="login-email">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={user.email}
            onChange={handleChange}
            disabled={loading || demoLoading}
            required
          />

          <label className="auth-label" htmlFor="login-password">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            name="password"
            placeholder="Enter password"
            value={user.password}
            onChange={handleChange}
            disabled={loading || demoLoading}
            required
          />

          <button type="submit" disabled={loading || demoLoading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <button
          type="button"
          className="demo-login-btn"
          disabled={loading || demoLoading}
          onClick={handleDemoLogin}
        >
          {demoLoading ? "Launching Demo..." : "Try Demo Account (₹1,00,000 Virtual)"}
        </button>

        <div className="auth-footer">
          <span>Don&apos;t have an account?</span>
          <Link to="/signup">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
