import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container p-4 p-md-5 mb-4">
      <div className="row text-center justify-content-center">
        <img
          src="media/images/heroHomeLanding.svg"
          alt="Home Image"
          className="m-2 img-fluid"
          style={{ maxWidth: "780px" }}
        />
        <h2 className="mt-4 headingTitle">Practice Trading Risk-Free</h2>
        <p className="fs-5 headingTitle mt-2">
          Simulated stock trading platform with ₹1,00,000 virtual capital, live portfolio P&amp;L tracking, and realistic order books.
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

export default Hero;
