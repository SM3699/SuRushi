import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../../config/api";
import { DASHBOARD_URL } from "../../config/urls";
import "./Auth.css";

const Login = () => {
    const [user, setUser] = useState({
        email: "",
        password: "",
    });

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const res = await axios.post(`${API_URL}/api/auth/login`, user, { withCredentials: true });

            setSuccess(res.data.message || "Login Successful!");

            setTimeout(() => {
                window.location.href = DASHBOARD_URL;
            }, 2000);

        } catch (err) {
            setError(err.response?.data?.message || "Invalid Email or Password");
            setTimeout(() => {
                setError("");
            }, 5000);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Login</h2>
                <p>Login to your trading account</p>
                {success && (<div className="success-message"> {success}</div>)}
                {error && (<div className="error-message"> {error} </div>)}

                <form onSubmit={handleSubmit}>

                    <input type="email" name="email"
                        placeholder="Email"
                        value={user.email}
                        onChange={handleChange}
                        required
                    />

                    <input type="password" name="password"
                        placeholder="Password"
                        value={user.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit"> Login </button>

                </form>

                <div className="auth-footer">
                    Don't have an account?
                    <Link to="/signup">Sign Up</Link>
                </div>

            </div>
        </div>
    );
};

export default Login;