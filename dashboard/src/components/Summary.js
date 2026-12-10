import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchDashboard } from "../slices/DashboardSlice";
import { DoughnutChart } from "./DoughnutChart";

const CHART_COLORS = [
  "rgba(65, 132, 243, 0.78)",
  "rgba(0, 179, 134, 0.78)",
  "rgba(245, 158, 11, 0.78)",
  "rgba(139, 92, 246, 0.78)",
  "rgba(239, 68, 68, 0.78)",
  "rgba(20, 184, 166, 0.78)",
  "rgba(236, 72, 153, 0.78)",
];

const Summary = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { summary, loading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);

  if (loading && !summary) {
    return <h4 className="text-muted">Loading Dashboard...</h4>;
  }

  if (!summary) {
    return <h4 className="text-muted">Unable to load dashboard summary.</h4>;
  }

  const pnlClass = summary.holdings.pnl >= 0 ? "profit" : "loss";
  const realizedClass = (summary.realizedPnL || 0) >= 0 ? "profit" : "loss";
  const allocationItems = summary.holdings.allocation || [];

  const allocationData = {
    labels: [
      ...allocationItems.map((item) => item.symbol),
      ...(summary.funds.availableCash > 0 ? ["Available Cash"] : []),
    ],
    datasets: [
      {
        label: "Portfolio Allocation (₹)",
        data: [
          ...allocationItems.map((item) => item.value),
          ...(summary.funds.availableCash > 0 ? [summary.funds.availableCash] : []),
        ],
        backgroundColor: CHART_COLORS,
        borderWidth: 1,
      },
    ],
  };

  return (
    <>
      <div className="username">
        <h3>Hi, {summary.userName}</h3>
        <h6 className="fs-5 mt-2">
          Welcome back to <b>SuRushi Trade</b> (Paper Trading Terminal)
        </h6>
      </div>

      <div className="dashboard-grid">
        <div className="summary-card" onClick={() => navigate("/funds")}>
          <h5>Available Margin</h5>
          <h2>₹{summary.funds.availableMargin.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</h2>
          <p>Virtual Buying Power</p>
        </div>

        <div className="summary-card" onClick={() => navigate("/funds")}>
          <h5>Used Margin</h5>
          <h2>₹{summary.funds.usedMargin.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</h2>
          <p>Cost Basis in Open Trades</p>
        </div>

        <div className="summary-card" onClick={() => navigate("/holdings")}>
          <h5>Holdings</h5>
          <h2>{summary.holdings.count}</h2>
          <p>Stocks Held</p>
        </div>

        <div className="summary-card" onClick={() => navigate("/positions")}>
          <h5>Open Positions</h5>
          <h2>{summary.positions.count}</h2>
          <p>Active Positions</p>
        </div>
      </div>

      <div className="summary-bottom-grid">
        <div className="portfolio-card">
          <h4>Portfolio Summary</h4>

          <div className="portfolio-row">
            <span>Total Investment</span>
            <span>₹{summary.holdings.investment.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="portfolio-row">
            <span>Current Value</span>
            <span>₹{summary.holdings.currentValue.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
          </div>

          <div className="portfolio-row">
            <span>Unrealised P&amp;L</span>
            <span className={pnlClass}>
              ₹{summary.holdings.pnl.toFixed(2)}&nbsp;({summary.holdings.pnlPercentage.toFixed(2)}%)
            </span>
          </div>

          <div className="portfolio-row">
            <span>Realised P&amp;L</span>
            <span className={realizedClass}>
              ₹{Number(summary.realizedPnL || 0).toFixed(2)}
            </span>
          </div>

          <div className="portfolio-row">
            <span>Orders (Today / Total)</span>
            <span>
              {summary.orders.today} / {summary.orders.total ?? summary.orders.today}
            </span>
          </div>
        </div>

        <div className="portfolio-card allocation-card">
          <h4>Portfolio Allocation</h4>
          {allocationItems.length === 0 && summary.funds.availableCash <= 0 ? (
            <p className="text-muted">Place a simulated trade from the Watchlist to view allocation.</p>
          ) : (
            <div className="allocation-chart-wrap">
              <DoughnutChart data={allocationData} />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Summary;
