import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFunds } from "../slices/FundsSlice";
import { fetchHoldings } from "../slices/HoldingsSlice";
import { fetchPositions } from "../slices/PositionsSlice";
import { fetchOrders } from "../slices/OrdersSlice";
import { fetchTrades } from "../slices/TradeSlice";
import { fetchDashboard } from "../slices/DashboardSlice";
import FundsModal from "./FundsModal";
import apiClient from "../api/client";
import { useToast } from "./ToastContext";

const Funds = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [resetting, setResetting] = useState(false);

  const dispatch = useDispatch();
  const { showToast } = useToast();

  const { funds, loading } = useSelector((state) => state.funds);

  useEffect(() => {
    dispatch(fetchFunds());
  }, [dispatch]);

  const handleResetAccount = async () => {
    try {
      setResetting(true);
      const res = await apiClient.post("/funds/reset", {});
      await Promise.all([
        dispatch(fetchFunds()),
        dispatch(fetchHoldings()),
        dispatch(fetchPositions()),
        dispatch(fetchOrders()),
        dispatch(fetchTrades()),
        dispatch(fetchDashboard()),
      ]);
      showToast(res.data?.message || "Account reset to ₹1,00,000", "success");
      setShowResetConfirm(false);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to reset account", "error");
    } finally {
      setResetting(false);
    }
  };

  if (loading && !funds) {
    return <h4 className="text-muted">Loading Wallet...</h4>;
  }

  if (!funds) {
    return <h4 className="text-muted">No Wallet Found</h4>;
  }

  const availableMargin = funds.availableCash + funds.collateral;

  return (
    <>
      <div className="funds">
        <p>Simulated Paper Trading Wallet — Virtual INR only (no real money transfers)</p>

        <div className="funds-actions">
          <button type="button" className="btn btn-green" onClick={() => setShowAddModal(true)}>
            Add Virtual Funds
          </button>
          <button type="button" className="btn btn-blue" onClick={() => setShowWithdrawModal(true)}>
            Withdraw
          </button>
          <button
            type="button"
            className="btn btn-red"
            onClick={() => setShowResetConfirm(true)}
          >
            Reset Account
          </button>
        </div>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Simulated Equity Margin</p>
          </span>
          <div className="table">
            <div className="data">
              <p>Available Margin</p>
              <p className="imp colored">₹{availableMargin.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Used Margin (Open Cost Basis)</p>
              <p className="imp">₹{funds.usedMargin.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Available Cash</p>
              <p className="imp">₹{funds.availableCash.toFixed(2)}</p>
            </div>

            <hr />

            <div className="data">
              <p>Opening Balance</p>
              <p>₹{funds.openingBalance.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Virtual Pay In</p>
              <p>₹{funds.payIn.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Virtual Pay Out</p>
              <p>₹{funds.payOut.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Collateral (Simulated)</p>
              <p>₹{funds.collateral.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <FundsModal
          title="Add Virtual Funds"
          api="add"
          closeModal={() => setShowAddModal(false)}
          onSuccess={() => {
            dispatch(fetchFunds());
            dispatch(fetchDashboard());
          }}
        />
      )}

      {showWithdrawModal && (
        <FundsModal
          title="Withdraw Virtual Funds"
          api="withdraw"
          closeModal={() => setShowWithdrawModal(false)}
          onSuccess={() => {
            dispatch(fetchFunds());
            dispatch(fetchDashboard());
          }}
        />
      )}

      {showResetConfirm && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Reset Paper Trading Account">
          <div className="fund-modal">
            <h3>Reset Paper Trading Account?</h3>
            <p className="text-muted mb-4">
              This clears all simulated holdings, positions, orders, and trade history, and resets your virtual cash to ₹1,00,000.00.
            </p>
            <div className="fund-buttons">
              <button
                type="button"
                className="cancel-btn"
                disabled={resetting}
                onClick={() => setShowResetConfirm(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-red"
                disabled={resetting}
                onClick={handleResetAccount}
              >
                {resetting ? "Resetting..." : "Confirm Reset"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Funds;
