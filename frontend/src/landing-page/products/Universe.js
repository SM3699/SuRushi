import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <div className="container my-5">
      <div className="row text-center p-3 mt-4 mb-4">
        <h3 className="headingTitle mt-3">Core Simulator Capabilities</h3>
        <p className="headingTitle mt-1 pt-1 fs-6 text-muted">
          Everything you need to practice stock discovery, order execution, and portfolio tracking
        </p>
      </div>

      <div className="row text-center gy-4 mb-5">
        <div className="col-12 col-md-4">
          <h5>Delayed NSE Watchlist</h5>
          <p className="text-muted mt-2" style={{ fontSize: "13px" }}>
            50 major NIFTY equities with server-cached Yahoo Finance delayed quotes and static fallback.
          </p>
        </div>
        <div className="col-12 col-md-4">
          <h5>Atomic Order Ledger</h5>
          <p className="text-muted mt-2" style={{ fontSize: "13px" }}>
            Server-validated market execution updating Funds, Positions, Holdings, Orders, and Trade Book.
          </p>
        </div>
        <div className="col-12 col-md-4">
          <h5>Portfolio Analytics</h5>
          <p className="text-muted mt-2" style={{ fontSize: "13px" }}>
            Allocation Doughnut chart, Holdings valuation bar graph, and 5D/1M/3M stock price history charts.
          </p>
        </div>
      </div>

      <div className="text-center">
        <Link to="/signup">
          <button type="button" className="signUpbtn mb-5 mt-2">
            Sign up for free
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Universe;
