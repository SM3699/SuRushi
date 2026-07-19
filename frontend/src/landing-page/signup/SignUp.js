import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signupUser } from "../../services/AuthService";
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

    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     setError("");
    //     setSuccess("");

    //     try {
    //         setLoading(true);

    //         const res = await signupUser(formData);
    //         if (res.data.success) {
    //             alert("Account Created Successfully");
    //             navigate("/login");
    //         } else {
    //             setError(res.data.message);
    //         }

    //     } catch (err) {
    //         setError(err.response?.data?.message || "Signup Failed");
    //     }
    //     setLoading(false);
    // };


    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        try {
            setLoading(true);
            const res = await signupUser(formData);

            if (res.data.success) {
                setSuccess(res.data.message || "Account Created Successfully!");
                setTimeout(() => {
                    navigate("/login");
                }, 1500);
            } else {
                setError(res.data.message);
                setTimeout(() => {
                    setError("");
                }, 5000);
            }
        } catch (err) {
            setError(err.response?.data?.message || "Signup Failed");
            setTimeout(() => {
                setError("");
            }, 5000);
        }

        setLoading(false);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Create Account</h2>
                <p>Open your trading account</p>

                {success && (<div className="success-message">{success}</div>)}
                {error && (<div className="error-message">{error} </div>)}

                <form onSubmit={handleSubmit}>

                    <input type="text" placeholder="Username" name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                    />

                    <input type="email" placeholder="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input type="password" placeholder="Password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" disabled={loading} >
                        {loading ? "Creating..." : "Create Account"}
                    </button>
                </form>

                <p>
                    Already have an account?
                    <Link to="/login"> Login </Link>
                </p>

            </div>

        </div>

    );

};

export default Signup;