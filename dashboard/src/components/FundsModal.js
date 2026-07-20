import React, { useState } from "react";
import axios from "axios";
import API_URL from "../config/api";

const FundsModal = ({ title, api, closeModal, onSuccess, }) => {
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const handleSubmit = async () => {

        setError("");

        if (!amount || Number(amount) <= 0) {
            setError("Please enter a valid amount.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${API_URL}/api/funds/${api}`, { amount: Number(amount), }, { withCredentials: true, });
            alert(res.data.message);
            onSuccess();
            closeModal();

        } catch (err) {
            setError(
                err.response?.data?.message || "Something went wrong."
            );

        } finally {
            setLoading(false);
        }

    };

    return (

        <div className="modal-overlay">
            <div className="fund-modal">
                <h3>{title}</h3>

                <input
                    type="number"
                    placeholder="Enter Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />

                {error && (<p className="fund-error">{error}</p>)}

                <div className="fund-buttons">
                    <button className="cancel-btn" onClick={closeModal}>Cancel</button>
                    <button className="submit-btn" disabled={loading} onClick={handleSubmit}>{loading ? "Please Wait..." : title}</button>
                </div>
            </div>
        </div>
    );
};

export default FundsModal;