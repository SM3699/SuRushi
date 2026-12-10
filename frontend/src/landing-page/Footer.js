import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container py-4">
        <div className="row gy-4 mt-2">
          <div className="col-12 col-md-4">
            <Link to="/">
              <img src="/media/images/SuRushiLogo.png" alt="SuRushi Logo" style={{ width: "130px" }} />
            </Link>
            <p className="mt-3 black-60" style={{ fontSize: "13px" }}>
              © 2026 SuRushi Paper Trading Simulator.
              <br />
              Built as an educational full-stack fintech portfolio project.
            </p>
          </div>

          <div className="col-6 col-md-2">
            <h5 className="headingTitle fs-6">Platform</h5>
            <Link to="/signup" className="footer-links">Create demo account</Link>
            <Link to="/login" className="footer-links">Login</Link>
            <Link to="/products" className="footer-links">Trading terminal</Link>
          </div>

          <div className="col-6 col-md-3">
            <h5 className="headingTitle fs-6">Resources</h5>
            <Link to="/pricing" className="footer-links">Fee structure guide</Link>
            <Link to="/support" className="footer-links">Help &amp; FAQ</Link>
            <Link to="/about" className="footer-links">About the project</Link>
          </div>

          <div className="col-12 col-md-3">
            <h5 className="headingTitle fs-6">Simulation Scope</h5>
            <p className="text-muted mb-1" style={{ fontSize: "13px" }}>
              • ₹1,00,000 virtual starting balance
            </p>
            <p className="text-muted mb-1" style={{ fontSize: "13px" }}>
              • Delayed NSE quotes with fallback
            </p>
            <p className="text-muted mb-0" style={{ fontSize: "13px" }}>
              • Zero real capital at risk
            </p>
          </div>
        </div>

        <hr className="my-4" />

        <div className="p-3 rounded border bg-white">
          <p className="footer-para mb-2" style={{ color: "#555", fontSize: "12px" }}>
            <strong>Simulation &amp; Educational Disclaimer:</strong> SuRushi Trade is a simulated paper-trading web application built solely for educational and portfolio demonstration purposes. All account balances (virtual INR), orders, positions, holdings, and profit/loss figures are 100% simulated.
          </p>
          <p className="footer-para mb-0" style={{ color: "#666", fontSize: "11.5px" }}>
            SuRushi is not a SEBI-registered stockbroker, depository participant, or investment advisor. No real securities are bought or sold, no real money is deposited or withdrawn, and market prices displayed may be delayed or simulated. Nothing on this platform constitutes financial or investment advice.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
