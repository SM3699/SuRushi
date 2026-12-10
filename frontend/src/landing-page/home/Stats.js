import React from "react";
import { Link } from "react-router-dom";

function Stats() {
  return (
    <div className="container my-4 p-4 p-md-5">
      <div className="row align-items-center gy-4">
        <div className="col-12 col-md-6">
          <h2 className="headingTitle mb-4">Built for Realistic Paper Trading</h2>

          <h4 className="headingTitle fs-5">Zero real-money risk</h4>
          <p className="text-muted">
            Every account starts with ₹1,00,000 in virtual INR so you can test buy/sell timing, position sizing, and portfolio allocation risk-free.
          </p>

          <h4 className="headingTitle fs-5">Clean, focused terminal</h4>
          <p className="text-muted">
            No gimmicks or clutter. Track delayed NSE quotes, search instruments, inspect price history charts, and place simulated orders smoothly.
          </p>

          <h4 className="headingTitle fs-5">Accurate portfolio accounting</h4>
          <p className="text-muted">
            Weighted-average cost basis, real-time unrealised P&amp;L, and per-trade realised P&amp;L are tracked consistently across every fill.
          </p>

          <h4 className="headingTitle fs-5">Reset &amp; iterate anytime</h4>
          <p className="text-muted">
            Top up virtual funds, test withdrawals, or reset your simulated portfolio back to ₹1,00,000 whenever you want a fresh start.
          </p>
        </div>

        <div className="col-12 col-md-6 text-center">
          <img
            src="media/images/ecosystem.png"
            alt="SuRushi Paper Trading Ecosystem"
            className="img-fluid"
            style={{ width: "95%" }}
          />
          <div className="mt-3 d-flex justify-content-center gap-4 flex-wrap">
            <Link to="/products" className="textDecoration">
              Explore platform features <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
            <Link to="/login" className="textDecoration">
              Try live demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
