import React from "react";
import { Link } from "react-router-dom";

function WantMore() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row text-center">
        <p className="headingTitle fs-5">
          Ready to explore the simulated trading terminal?{" "}
          <Link to="/login" className="textDecoration">
            Launch Demo Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default WantMore;
