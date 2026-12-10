import React, { useState } from "react";
import apiClient from "../api/client";
import { useToast } from "./ToastContext";

const FundsModal = ({ title, api, closeModal, onSuccess }) => {
  const { showToast } = useToast();
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const parsed = Number(amount);
    if (!Number.isFinite(parsed) || parsed <= 0 || parsed > 10000000) {
      setError("Please enter a valid amount between ₹1 and ₹1,00,00,000.");
      return;
    }

    try {
      setLoading(true);
      const res = await apiClient.post(`/funds/${api}`, { amount: parsed });
      showToast(res.data?.message || "Wallet updated", "success");
      onSuccess();
      closeModal();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={title}>
      <form className="fund-modal" onSubmit={handleSubmit}>
        <h3>{title}</h3>

        <label htmlFor="funds-amount-input" className="visually-hidden">
          Amount in INR
        </label>
        <input
          id="funds-amount-input"
          type="number"
          min="1"
          max="10000000"
          step="any"
          placeholder="Enter Virtual Amount (₹)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          disabled={loading}
        />

        {error && <p className="fund-error">{error}</p>}

        <div className="fund-buttons">
          <button type="button" className="cancel-btn" onClick={closeModal} disabled={loading}>
            Cancel
          </button>
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Please Wait..." : title}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FundsModal;
