import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import apiClient from "../api/client";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

const StockAnalyticsModal = ({ stock, onClose, onTrade }) => {
  const [range, setRange] = useState("1mo");
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadHistory = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get(
          `/market/history/${encodeURIComponent(stock.symbol)}?range=${range}`
        );
        if (active) {
          setHistory(res.data);
        }
      } catch (err) {
        if (active) {
          setHistory(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadHistory();
    return () => {
      active = false;
    };
  }, [stock.symbol, range]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const points = history?.points || [];
  const lineColor = stock.isDown ? "#ef4444" : "#16a34a";
  const fillColor = stock.isDown ? "rgba(239, 68, 68, 0.12)" : "rgba(22, 163, 74, 0.12)";

  const chartData = {
    labels: points.map((p) => p.date),
    datasets: [
      {
        label: `${stock.symbol} Close (₹)`,
        data: points.map((p) => p.close),
        borderColor: lineColor,
        backgroundColor: fillColor,
        fill: true,
        tension: 0.25,
        pointRadius: 2,
      },
    ],
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={`${stock.symbol} Analytics`}>
      <div className="analytics-modal">
        <div className="analytics-header">
          <div>
            <h3>{stock.symbol}</h3>
            <p className="text-muted mb-0">
              {stock.name} {stock.sector ? `• ${stock.sector}` : ""}
            </p>
          </div>
          <div className="text-end">
            <h4 className="mb-0">₹{Number(stock.price).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</h4>
            <small className={stock.isDown ? "loss" : "profit"}>{stock.percent}</small>
          </div>
        </div>

        <div className="analytics-range-bar">
          {[
            { label: "5D", value: "5d" },
            { label: "1M", value: "1mo" },
            { label: "3M", value: "3mo" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`range-pill ${range === opt.value ? "active" : ""}`}
              onClick={() => setRange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
          <span className="ms-auto text-muted" style={{ fontSize: "12px" }}>
            {history?.source === "yahoo-delayed" ? "Yahoo Finance Delayed" : "Simulated Series"}
          </span>
        </div>

        <div className="analytics-chart-box">
          {loading ? (
            <p className="text-muted text-center py-5">Loading price history...</p>
          ) : points.length > 0 ? (
            <Line
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
              }}
            />
          ) : (
            <p className="text-muted text-center py-5">Historical chart unavailable.</p>
          )}
        </div>

        <div className="analytics-footer">
          <button
            type="button"
            className="btn btn-blue"
            onClick={() => onTrade({ ...stock, mode: "BUY" })}
          >
            Buy {stock.symbol}
          </button>
          <button
            type="button"
            className="btn btn-red"
            onClick={() => onTrade({ ...stock, mode: "SELL" })}
          >
            Sell {stock.symbol}
          </button>
          <button type="button" className="btn btn-grey" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default StockAnalyticsModal;
