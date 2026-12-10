import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { LANDING_URL } from "../config/urls";
import { logoutUser } from "../api/AuthApi";
import { clearStoredToken } from "../api/client";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/" },
  { label: "Orders", path: "/orders" },
  { label: "Trade Book", path: "/trades" },
  { label: "Holdings", path: "/holdings" },
  { label: "Positions", path: "/positions" },
  { label: "Funds", path: "/funds" },
  { label: "Tools", path: "/apps" },
];

function Menu({ user = { username: "", email: "" } }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      // Proceed to clear local session even if network call fails
    } finally {
      clearStoredToken();
      window.location.href = `${LANDING_URL}/login`;
    }
  };

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="menu-container">
      <Link to="/" className="brand-logo-link" aria-label="SuRushi Trade Dashboard Home">
        <img src="/SuRushiLogo.png" alt="SuRushi Trade" style={{ width: "68px" }} />
      </Link>

      <nav className="menus" aria-label="Main navigation">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <Link
                className="text-decoration"
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className={isActive(item.path) ? "menu selected" : "menu"}>
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="menu-right-controls">
        <div className="profile-area">
          <button
            type="button"
            className="profile profile-trigger"
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            onClick={() => setProfileOpen((prev) => !prev)}
          >
            <div className="avatar">
              {user.username ? user.username.charAt(0).toUpperCase() : "U"}
            </div>
            <span className="profile-name">{user.username || "Trader"}</span>
            <span aria-hidden="true" style={{ fontSize: "10px", color: "#666" }}>
              ▼
            </span>
          </button>

          {profileOpen && (
            <div className="profile-dropdown" role="menu">
              <h4>{user.username || "Trader"}</h4>
              <p>{user.email}</p>
              <hr />
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/funds");
                }}
              >
                Wallet &amp; Reset Account
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/orders");
                }}
              >
                Order &amp; Trade History
              </button>
              <button type="button" role="menuitem" className="logout-btn" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          className="mobile-nav-toggle"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-nav-drawer" role="navigation" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`mobile-nav-item ${isActive(item.path) ? "active" : ""}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
