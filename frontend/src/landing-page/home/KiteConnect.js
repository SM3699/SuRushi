import React from "react";
import { Link } from "react-router-dom";

function KiteConnect() {
  return (
    <div className="container my-4 p-3 rounded" style={{ backgroundColor: "#F6FBFF" }}>
      <div className="row align-items-center text-center gy-2">
        <div className="col-3 col-md-2">
          <img src="media/images/kc-logo-landing.svg" alt="API Architecture" style={{ maxWidth: "85%" }} />
        </div>
        <div className="col-6 col-md-8">
          <p className="text-muted mb-0" style={{ fontSize: "14px" }}>
            Powered by a full-stack REST API with JWT authentication, delayed market quote caching, and atomic MongoDB ledger updates.{" "}
            <Link to="/about" className="textDecoration">
              Learn more <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </Link>
          </p>
        </div>
        <div className="col-3 col-md-2">
          <img src="media/images/kc-banner-image.svg" alt="Platform illustration" style={{ maxWidth: "85%" }} />
        </div>
      </div>
    </div>
  );
}

export default KiteConnect;
