import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./OrderWindow.css";
import apiClient from "../api/client";
import { fetchPositions } from "../slices/PositionsSlice";
import { fetchOrders } from "../slices/OrdersSlice";
import { fetchHoldings } from "../slices/HoldingsSlice";
import { fetchFunds } from "../slices/FundsSlice";
import { fetchTrades } from "../slices/TradeSlice";
import { fetchDashboard } from "../slices/DashboardSlice";
import { useToast } from "./ToastContext";

const OrderWindow = ({ stock, closeWindow }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const funds = useSelector((state) => state.funds.funds);
  const watchlist = useSelector((state) => state.market.watchlist);

  const liveQuote = watchlist.find(
    (item) =>
      item.symbol?.toLowerCase() === (stock.symbol || stock.name || "").toLowerCase() ||
      item.name?.toLowerCase() === (stock.name || "").toLowerCase()
  );

  const marketPrice = Number(liveQuote?.price ?? stock.price ?? 0);
  const displaySymbol = liveQuote?.symbol || stock.symbol || stock.name;

  const [stockQuantity, setStockQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isBuy = stock.mode === "BUY";
  const parsedQty = Number(stockQuantity);
  const isValidQty = Number.isInteger(parsedQty) && parsedQty > 0 && parsedQty <= 100000;
  const estimatedCost = isValidQty ? parsedQty * marketPrice : 0;
  const availableCash = Number(funds?.availableCash ?? 0);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !submitting) {
        closeWindow();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeWindow, submitting]);

  const handleOrderClick = async (e) => {
    e.preventDefault();
    setError("");

    if (!isValidQty) {
      setError("Quantity must be a positive whole number (1 – 100,000).");
      return;
    }

    if (isBuy && funds && estimatedCost > availableCash) {
      setError(
        `Insufficient balance. Required ₹${estimatedCost.toFixed(2)}, available ₹${availableCash.toFixed(2)}.`
      );
      return;
    }

    try {
      setSubmitting(true);
      const endpoint = isBuy ? "/positions/buyStock" : "/positions/sellStock";

      const response = await apiClient.post(endpoint, {
        product: "CNC",
        symbol: displaySymbol,
        name: displaySymbol,
        qty: parsedQty,
      });

      await Promise.all([
        dispatch(fetchPositions()),
        dispatch(fetchOrders()),
        dispatch(fetchHoldings()),
        dispatch(fetchFunds()),
        dispatch(fetchTrades()),
        dispatch(fetchDashboard()),
      ]);

      showToast(response.data?.message || "Order placed successfully", "success");
      closeWindow();
    } catch (err) {
      const msg = err.response?.data?.message || "Order execution failed.";
      setError(msg);
      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${isBuy ? "Buy" : "Sell"} ${displaySymbol}`}
    >
      <form className="order-window order-modal-card" onSubmit={handleOrderClick}>
        <div className={`order-header ${isBuy ? "buy-header" : "sell-header"}`}>
          <div>
            <h3>{displaySymbol}</h3>
            <small>NSE • CNC • MARKET ORDER</small>
          </div>
          <span className="order-type">{isBuy ? "BUY" : "SELL"}</span>
        </div>

        <div className="regular-order">
          <div className="market-price">
            <span>Server Market Price (LTP)</span>
            <h2>
              ₹{marketPrice.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </h2>
          </div>

          <div className="inputs">
            <fieldset>
              <legend>
                <label htmlFor="order-qty-input">Quantity</label>
              </legend>
              <input
                id="order-qty-input"
                type="number"
                min="1"
                step="1"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
                disabled={submitting}
              />
            </fieldset>

            <fieldset>
              <legend>
                <label htmlFor="order-price-input">Order Type</label>
              </legend>
              <input
                id="order-price-input"
                type="text"
                value={`MARKET @ ₹${marketPrice.toFixed(2)}`}
                readOnly
                aria-readonly="true"
              />
            </fieldset>
          </div>

          <div className="qty-chips">
            {[1, 5, 10, 25].map((n) => (
              <button
                key={n}
                type="button"
                className="qty-chip"
                disabled={submitting}
                onClick={() => setStockQuantity(n)}
              >
                {n} qty
              </button>
            ))}
          </div>

          <div className="order-summary">
            <div>
              <span>Estimated Order Value</span>
              <strong>
                ₹{estimatedCost.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </strong>
            </div>
            {funds && (
              <div className="mt-1">
                <span>Available Virtual Cash</span>
                <span>
                  ₹{availableCash.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
              </div>
            )}
          </div>

          {error && <p className="error-msg">{error}</p>}
        </div>

        <div className="buttons">
          <button
            type="submit"
            disabled={submitting}
            className={`btn ${isBuy ? "btn-blue" : "btn-red"}`}
          >
            {submitting ? "Executing..." : `${isBuy ? "Buy" : "Sell"} ${displaySymbol}`}
          </button>

          <button
            type="button"
            disabled={submitting}
            className="btn btn-grey"
            onClick={closeWindow}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrderWindow;
