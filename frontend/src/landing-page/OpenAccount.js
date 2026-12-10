import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <div className="container p-4 p-md-5 mb-4">
      <div className="row text-center">
        <h2 className="mt-4 headingTitle fs-3">Open a SuRushi Paper Trading Account</h2>
        <p className="fs-5 headingTitle mt-2 text-muted">
          Practice equity trading risk-free with ₹1,00,000 virtual capital and ₹0 real brokerage.
        </p>
        <div>
          <Link to="/signup">
            <button type="button" className="signUpbtn mb-4 mt-3">
              Sign up for free
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
