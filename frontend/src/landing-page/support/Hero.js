import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="py-4" style={{ backgroundColor: "#F6F6F6" }}>
      <div className="container">
        <div className="row align-items-center mb-2">
          <div className="col-8">
            <h2 className="headingTitle mt-3 mb-3">Help &amp; Simulation Guide</h2>
          </div>

          <div className="col-4 text-end mt-3 mb-3">
            <Link to="/login" className="btn btn-primary px-4 py-2">
              Open Terminal
            </Link>
          </div>
        </div>

        <p className="text-muted mb-2">
          Quick answers on how virtual capital, market quotes, portfolio accounting, and account resets work inside SuRushi Trade.
        </p>
      </div>
    </div>
  );
}

export default Hero;
