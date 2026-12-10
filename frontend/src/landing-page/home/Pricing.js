import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container my-4 p-4 p-md-5">
      <div className="row align-items-center gy-4">
        <div className="col-12 col-md-5">
          <h2 className="headingTitle">100% Free Simulation</h2>
          <p className="text-muted">
            SuRushi Trade is completely free for paper trading practice—zero real charges, zero brokerage, and instant virtual capital.
          </p>
          <Link to="/pricing" className="textDecoration">
            View fee schedule guide <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>
        <div className="col-12 col-md-7">
          <div className="row text-center gy-3">
            <div className="col-4">
              <img src="media/images/pricing0.svg" alt="Zero account opening fee" style={{ width: "85%", maxHeight: "90px" }} />
              <p className="text-muted fs-6 mt-2">Free demo account</p>
            </div>
            <div className="col-4">
              <img src="media/images/pricing0.svg" alt="Zero simulated brokerage" style={{ width: "85%", maxHeight: "90px" }} />
              <p className="text-muted fs-6 mt-2">₹0 simulated trades</p>
            </div>
            <div className="col-4">
              <img src="media/images/pricing-other-trades.svg" alt="Educational fee reference" style={{ width: "85%", maxHeight: "90px" }} />
              <p className="text-muted fs-6 mt-2">Real-world fee guide</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
