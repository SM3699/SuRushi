import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHoldings } from "../slices/HoldingsSlice";
import { VerticalGraph } from "./VerticalGraph";
import OrderWindow from "./OrderWindow";

const Holdings = () => {
  const [selectedStock, setSelectedStock] = useState(null);
  const dispatch = useDispatch();

  const { holdings: allHoldings, loading, error } = useSelector(
    (state) => state.holdings
  );

  useEffect(() => {
    dispatch(fetchHoldings());
  }, [dispatch]);

  if (loading && allHoldings.length === 0) {
    return <h4 className="text-muted">Loading Holdings...</h4>;
  }

  if (error) {
    return <p className="error-msg">{error}</p>;
  }

  if (allHoldings.length === 0) {
    return (
      <div className="no-orders mx-auto mt-4">
        <h3>No Holdings Yet</h3>
        <p>Select any NSE instrument from the Watchlist to place your first simulated Buy order.</p>
      </div>
    );
  }

  const labels = allHoldings.map((stock) => stock.symbol || stock.name);
  const data = {
    labels,
    datasets: [
      {
        label: "Current Value (₹)",
        data: allHoldings.map((stock) => Number((stock.price * stock.qty).toFixed(2))),
        backgroundColor: "rgba(65, 132, 243, 0.65)",
      },
    ],
  };

  let totalInvestment = 0;
  let currentValue = 0;

  allHoldings.forEach((stock) => {
    totalInvestment += stock.avg * stock.qty;
    currentValue += stock.price * stock.qty;
  });

  const pnl = currentValue - totalInvestment;
  const pnlPercentage = totalInvestment === 0 ? 0 : (pnl / totalInvestment) * 100;
  const pnlClass = pnl >= 0 ? "profit" : "loss";

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>Current Value</th>
              <th>P&amp;L</th>
              <th>Net</th>
              <th>Day</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {allHoldings.map((stock) => {
              const currVal = stock.price * stock.qty;
              const profit = currVal - stock.avg * stock.qty;
              const profitClass = profit >= 0 ? "profit" : "loss";
              const dayClass = stock.isDown ? "loss" : "profit";

              return (
                <tr key={stock._id}>
                  <td>{stock.symbol || stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>₹{Number(stock.avg).toFixed(2)}</td>
                  <td>₹{Number(stock.price).toFixed(2)}</td>
                  <td>₹{currVal.toFixed(2)}</td>
                  <td className={profitClass}>₹{profit.toFixed(2)}</td>
                  <td className={profitClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                  <td>
                    <div className="trade-actions">
                      <button
                        type="button"
                        className="buy-btn"
                        onClick={() => setSelectedStock({ ...stock, mode: "BUY" })}
                      >
                        Buy
                      </button>

                      <button
                        type="button"
                        className="sell-btn"
                        onClick={() => setSelectedStock({ ...stock, mode: "SELL" })}
                      >
                        Sell
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="holdings-summary-row mt-4 mb-4">
        <div className="summary-card">
          <h5>Total Investment</h5>
          <h2>₹{totalInvestment.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</h2>
        </div>

        <div className="summary-card">
          <h5>Current Value</h5>
          <h2>₹{currentValue.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</h2>
        </div>

        <div className="summary-card">
          <h5>Unrealised P&amp;L</h5>
          <h2 className={pnlClass}>
            ₹{pnl.toFixed(2)} ({pnlPercentage.toFixed(2)}%)
          </h2>
        </div>
      </div>

      <div className="portfolio-card">
        <VerticalGraph data={data} />
      </div>

      {selectedStock && (
        <OrderWindow
          stock={selectedStock}
          closeWindow={() => setSelectedStock(null)}
        />
      )}
    </>
  );
};

export default Holdings;
