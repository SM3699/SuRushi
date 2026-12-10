import React, { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import { captureTokenFromHash, setStoredToken, clearStoredToken } from "../api/client";
import { verifyUser, demoLogin } from "../api/AuthApi";
import { LANDING_URL } from "../config/urls";
import { fetchMarketQuotes } from "../slices/MarketSlice";
import { fetchFunds } from "../slices/FundsSlice";
import { fetchDashboard } from "../slices/DashboardSlice";

const Home = () => {
  const dispatch = useDispatch();
  const marketSource = useSelector((state) => state.market.source);

  const [authState, setAuthState] = useState({
    checking: true,
    authenticated: false,
    user: { username: "", email: "" },
  });
  const [demoLoading, setDemoLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const checkAuth = useCallback(async () => {
    try {
      captureTokenFromHash();
      const res = await verifyUser();
      if (res.data?.status && res.data?.user) {
        setAuthState({
          checking: false,
          authenticated: true,
          user: res.data.user,
        });
      } else {
        clearStoredToken();
        setAuthState({
          checking: false,
          authenticated: false,
          user: { username: "", email: "" },
        });
      }
    } catch (err) {
      setAuthState({
        checking: false,
        authenticated: false,
        user: { username: "", email: "" },
      });
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (!authState.authenticated) return;

    dispatch(fetchMarketQuotes());
    dispatch(fetchFunds());
    dispatch(fetchDashboard());

    const interval = setInterval(() => {
      dispatch(fetchMarketQuotes());
    }, 60000);

    return () => clearInterval(interval);
  }, [authState.authenticated, dispatch]);

  const handleDemoLogin = async () => {
    try {
      setDemoLoading(true);
      setAuthError("");
      const res = await demoLogin();
      if (res.data?.token) {
        setStoredToken(res.data.token);
      }
      if (res.data?.user) {
        setAuthState({
          checking: false,
          authenticated: true,
          user: res.data.user,
        });
      } else {
        await checkAuth();
      }
    } catch (err) {
      setAuthError(
        err.response?.data?.message || "Unable to start demo session. Please try again."
      );
    } finally {
      setDemoLoading(false);
    }
  };

  if (authState.checking) {
    return (
      <div className="auth-gate-container">
        <div className="auth-gate-card">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Verifying session...</span>
          </div>
          <h4>Connecting to SuRushi Trade</h4>
          <p>Verifying your paper trading session...</p>
        </div>
      </div>
    );
  }

  if (!authState.authenticated) {
    return (
      <div className="auth-gate-container">
        <div className="auth-gate-card">
          <img
            src="/SuRushiLogo.png"
            alt="SuRushi Trade"
            style={{ width: "84px", marginBottom: "14px" }}
          />
          <h3>Sign in to SuRushi Trade</h3>
          <p>
            Your session is not active. Sign in with your account or launch an
            instant ₹1,00,000 simulated demo portfolio.
          </p>
          {authError && <p className="error-msg mb-3">{authError}</p>}
          <div className="auth-gate-actions">
            <a className="btn btn-blue" href={`${LANDING_URL}/login`}>
              Go to Login
            </a>
            <button
              type="button"
              className="btn btn-green"
              disabled={demoLoading}
              onClick={handleDemoLogin}
            >
              {demoLoading ? "Starting Demo..." : "Try Demo Account"}
            </button>
          </div>
          <small className="text-muted d-block mt-3">
            Simulated paper trading only — no real money or live brokerage orders.
          </small>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="simulation-banner" role="note">
        <span>
          <strong>SIMULATED PAPER TRADING</strong> — Virtual INR only (₹1,00,000 starting capital).
          Not a registered brokerage or investment advice.
        </span>
        <span className="feed-badge">
          {marketSource === "yahoo-delayed" ? "Market Feed: Delayed NSE Quotes" : "Market Feed: Simulated Fallback"}
        </span>
      </div>
      <TopBar user={authState.user} />
      <Dashboard />
    </>
  );
};

export default Home;
