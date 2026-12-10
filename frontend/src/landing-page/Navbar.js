import React, { useState } from "react";
import { Link } from "react-router-dom";
import { DASHBOARD_URL } from "../config/urls";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="navbar sticky-top border-bottom" style={{ backgroundColor: "#fff", minHeight: "62px" }}>
        <div className="container d-flex justify-content-between align-items-center">
          <Link className="navbar-brand m-0" to="/">
            <img src="/media/images/SuRushiLogo.png" alt="SuRushi Trade Logo" style={{ height: "58px" }} />
          </Link>

          <ul className="navbar-nav flex-row d-none d-lg-flex align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/signup">Signup</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/login">Login</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">Products</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/pricing">Pricing</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/support">Support</Link>
            </li>
            <li className="nav-item ms-3">
              <a
                className="btn btn-primary btn-sm px-3"
                href={DASHBOARD_URL || "/login"}
              >
                Terminal
              </a>
            </li>
          </ul>

          <button
            type="button"
            className="btn border-0 d-lg-none"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            <i className="fa fa-bars fs-2" aria-hidden="true"></i>
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="mobile-menu border-bottom bg-white">
          <div className="container py-4">
            <div className="row">
              <div className="col-6">
                <Link className="mobile-link d-block mb-3" to="/signup" onClick={() => setIsOpen(false)}>
                  Signup
                </Link>
                <Link className="mobile-link d-block mb-3" to="/login" onClick={() => setIsOpen(false)}>
                  Login
                </Link>
                <Link className="mobile-link d-block" to="/products" onClick={() => setIsOpen(false)}>
                  Products
                </Link>
              </div>
              <div className="col-6">
                <Link className="mobile-link d-block mb-3" to="/about" onClick={() => setIsOpen(false)}>
                  About
                </Link>
                <Link className="mobile-link d-block mb-3" to="/pricing" onClick={() => setIsOpen(false)}>
                  Pricing
                </Link>
                <Link className="mobile-link d-block" to="/support" onClick={() => setIsOpen(false)}>
                  Support
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
