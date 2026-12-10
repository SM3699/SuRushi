import React from "react";
import { Link } from "react-router-dom";

function CreateTicket() {
  return (
    <div className="container mt-4 mb-5">
      <div className="row gy-4">
        <div className="col-12 col-lg-8">
          <div className="accordion" id="supportAccordion">
            <div className="accordion-item custom-accordion mb-3">
              <h3 className="accordion-header border-bottom">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#accountOpening"
                >
                  <i className="fa fa-plus-circle me-3 fs-4 text-primary" aria-hidden="true"></i>
                  <span className="fs-5">Virtual Account &amp; Demo Access</span>
                </button>
              </h3>
              <div id="accountOpening" className="accordion-collapse collapse show" data-bs-parent="#supportAccordion">
                <div className="accordion-body">
                  <ul className="faq-list">
                    <li>Every new account starts automatically with ₹1,00,000 in virtual INR.</li>
                    <li>You can also launch a shared demo session immediately from the Login page.</li>
                    <li>No KYC, PAN, bank account, or real deposits are required.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="accordion-item custom-accordion mb-3">
              <h3 className="accordion-header border-bottom">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#orderExecution"
                >
                  <i className="fa fa-line-chart me-3 fs-4 text-primary" aria-hidden="true"></i>
                  <span className="fs-5">Market Quotes &amp; Order Execution</span>
                </button>
              </h3>
              <div id="orderExecution" className="accordion-collapse collapse" data-bs-parent="#supportAccordion">
                <div className="accordion-body">
                  <ul className="faq-list">
                    <li>Prices are fetched from delayed Yahoo Finance NSE feeds with a 60-second cache and static fallback.</li>
                    <li>Market orders execute at the server-verified quote to prevent client-side price tampering.</li>
                    <li>Weighted-average cost basis and realised P&amp;L are computed automatically on every buy and sell.</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="accordion-item custom-accordion">
              <h3 className="accordion-header border-bottom">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#fundSection"
                >
                  <i className="fa fa-inr me-3 fs-4 text-primary" aria-hidden="true"></i>
                  <span className="fs-5">Virtual Funds &amp; Account Reset</span>
                </button>
              </h3>
              <div id="fundSection" className="accordion-collapse collapse" data-bs-parent="#supportAccordion">
                <div className="accordion-body">
                  <ul className="faq-list">
                    <li>Add or withdraw simulated virtual cash anytime from the Funds tab.</li>
                    <li>Use the Reset Account button on the Funds page to restore ₹1,00,000 and clear positions/orders.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="p-3 rounded mb-4" style={{ backgroundColor: "#fff7ed", borderLeft: "6px solid #f97316" }}>
            <h6 className="mb-2">Simulation Notice</h6>
            <p className="mb-0 text-muted" style={{ fontSize: "13px" }}>
              SuRushi is an educational paper-trading simulator. No real money or real exchange orders are involved.
            </p>
          </div>

          <div className="accordion-item custom-accordion">
            <h4 className="text-muted fs-6 p-3 mb-0 border-bottom" style={{ backgroundColor: "#F6F6F6" }}>
              Quick Links
            </h4>
            <ol className="faq-list-number ms-1 p-3 mb-0">
              <li><Link to="/signup">Create free paper account</Link></li>
              <li><Link to="/login">Sign in or launch demo</Link></li>
              <li><Link to="/pricing">Reference fee guide</Link></li>
              <li><Link to="/about">About SuRushi Trade</Link></li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
