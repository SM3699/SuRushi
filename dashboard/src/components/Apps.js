import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Apps = () => {
  const { source, updatedAt, watchlist } = useSelector((state) => state.market);

  return (
    <div>
      <h3 className="title">Paper Trading Tools &amp; Platform Info</h3>

      <div className="tools-grid">
        <div className="portfolio-card">
          <h4>Market Data Feed</h4>
          <p className="text-muted">
            Quotes are fetched from Yahoo Finance delayed NSE feeds with a 60-second server cache and automatic static fallback.
          </p>
          <div className="portfolio-row">
            <span>Active Source</span>
            <span className="colored">{source}</span>
          </div>
          <div className="portfolio-row">
            <span>Tracked Instruments</span>
            <span>{watchlist.length} NSE Equities</span>
          </div>
          <div className="portfolio-row">
            <span>Last Sync</span>
            <span>{updatedAt ? new Date(updatedAt).toLocaleTimeString() : "On demand"}</span>
          </div>
        </div>

        <div className="portfolio-card">
          <h4>Simulation Rules &amp; Accounting</h4>
          <p className="text-muted">
            Every account starts with ₹1,00,000 in virtual INR. Orders execute at server-verified market prices using weighted-average cost accounting.
          </p>
          <div className="d-flex gap-2 mt-3 flex-wrap">
            <Link className="btn btn-blue" to="/funds">
              Manage Wallet / Reset
            </Link>
            <Link className="btn btn-green" to="/trades">
              View Trade Book
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Apps;
