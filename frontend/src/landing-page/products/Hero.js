import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container my-5">
      <div className="row text-center p-3 mt-4 mb-4">
        <h2 className="headingTitle mt-3">SuRushi Trading Modules</h2>
        <p className="headingTitle mt-1 pt-1 fs-5 text-muted">
          Sleek, intuitive simulated trading and portfolio analytics tools
        </p>
        <p className="headingTitle pt-1">
          <Link to="/login" className="textDecoration">
            Launch demo terminal <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </Link>
        </p>
      </div>
      <hr />
    </div>
  );
}

export default Hero;
