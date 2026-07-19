import React, { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { fetchDashboard } from "../slices/DashboardSlice";

const Summary = () => {
  const dispatch = useDispatch();

  const summary = useSelector(
    state => state.dashboard.summary
  );

  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);

  if (!summary) {
    return <h3>Loading Dashboard...</h3>;
  }

  const pnlClass = summary.holdings.pnl >= 0 ? "profit" : "loss";

  return (
    <>
      <div className="username">
        <h3>Hi, {summary.userName} 👋</h3>

        <h6 className="fs-5 mt-2">Welcome back to <b>SuRushi Trade</b></h6>
      </div>

      <div className="dashboard-grid">
        <div className="summary-card">
          <h5>Available Margin</h5>
          <h2>₹{summary.funds.availableMargin.toFixed(2)}</h2>
          <p>Buying Power</p>
        </div>

        <div className="summary-card">
          <h5>Used Margin</h5>
          <h2>₹{summary.funds.usedMargin.toFixed(2)}</h2>
          <p>Margin Blocked</p>
        </div>

        <div className="summary-card">
          <h5>Holdings</h5>
          <h2>{summary.holdings.count}</h2>
          <p>Stocks</p>
        </div>

        <div className="summary-card">
          <h5>Open Positions</h5>
          <h2>{summary.positions.count}</h2>
          <p>Active Trades</p>
        </div>
      </div>

      <div className="portfolio-card">

        <h4>Portfolio Summary</h4>

        <div className="portfolio-row">
          <span>Investment</span>
          <span>₹{summary.holdings.investment.toFixed(2)}</span>
        </div>

        <div className="portfolio-row">
          <span>Current Value</span>
          <span>₹{summary.holdings.currentValue.toFixed(2)}</span>
        </div>

        <div className="portfolio-row">
          <span>Total P&L</span>
          <span className={pnlClass}>
            ₹{summary.holdings.pnl.toFixed(2)}&nbsp;({summary.holdings.pnlPercentage.toFixed(2)}%)
          </span>

        </div>

        <div className="portfolio-row">
          <span>Orders</span>
          <span>{summary.orders.today}</span>
        </div>

      </div>
    </>
  );
};

export default Summary;