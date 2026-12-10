import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signupUser } from "../../services/AuthService";
import { DASHBOARD_URL } from "../../config/urls";
import "./Auth.css";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (formData.username.trim().length < 2) {
      setError("Username must be at least 2 characters.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      const res = await signupUser(formData);

      if (res.data?.success) {
        setSuccess(
          res.data.message || "Paper trading account created with ₹1,00,000 virtual funds!"
        );
        const token = res.data?.token;
        setTimeout(() => {
          if (token && DASHBOARD_URL) {
            window.location.href = `${DASHBOARD_URL}/#token=${encodeURIComponent(token)}`;
          } else {
            navigate("/login");
          }
        }, 1000);
      } else {
        setError(res.data?.message || "Signup failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p>Start simulated paper trading with ₹1,00,000 virtual cash</p>

        {success && <div className="success-message">{success}</div>}
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label className="auth-label" htmlFor="signup-username">
            Full Name / Username
          </label>
          <input
            id="signup-username"
            type="text"
            placeholder="e.g. Suraj Mane"
            name="username"
            value={formData.username}
            onChange={handleChange}
            disabled={loading}
            required
          />

          <label className="auth-label" htmlFor="signup-email">
            Email Address
          </label>
          <input
            id="signup-email"
            type="email"
            placeholder="you@example.com"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
            required
          />

          <label className="auth-label" htmlFor="signup-password">
            Password (min. 6 characters)
          </label>
          <input
            id="signup-password"
            type="password"
            placeholder="Create password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            disabled={loading}
            minLength={6}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Account"}
          </button>
        </form>

        <div className="auth-footer">
          <span>Already have an account?</span>
          <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
