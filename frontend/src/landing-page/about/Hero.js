import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container my-5">
      <div className="row text-center p-3 mt-4 mb-4">
        <h2 className="headingTitle fs-4">
          Simulated Paper Trading for Aspiring Traders &amp; Investors.
          <br />
          Engineered as a Full-Stack Fintech Portfolio Platform.
        </h2>
      </div>
      <hr />
      <div className="row my-5 pt-3 gy-4">
        <div className="col-md-1 d-none d-md-block"></div>
        <div className="col-12 col-md-5">
          <p className="text-muted heroPinfo">
            SuRushi Trade is an educational paper-trading web application built with React, Redux Toolkit, Node.js, Express, and MongoDB. Every registered user receives ₹1,00,000 in virtual capital to practice equity investing safely.
          </p>
          <p className="text-muted heroPinfo">
            Unlike static UI clones, SuRushi enforces server-side market price verification, weighted-average portfolio calculations, and atomic cash/position updates across every simulated order.
          </p>
        </div>
        <div className="col-12 col-md-5">
          <p className="text-muted heroPinfo">
            Market quotes are fetched from delayed Yahoo Finance NSE feeds with a 60-second server cache and deterministic static fallback so the terminal remains reliable even when external APIs throttle.
          </p>
          <p className="text-muted heroPinfo">
            Explore the{" "}
            <Link to="/products" className="textDecoration">platform modules</Link>{" "}
            or launch the{" "}
            <Link to="/login" className="textDecoration">demo trading terminal</Link>.
          </p>
        </div>
        <div className="col-md-1 d-none d-md-block"></div>
      </div>
    </div>
  );
}

export default Hero;
