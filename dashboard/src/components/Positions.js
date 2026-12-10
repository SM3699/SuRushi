import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPositions } from "../slices/PositionsSlice";
import OrderWindow from "./OrderWindow";

const Positions = () => {
  const [selectedStock, setSelectedStock] = useState(null);
  const dispatch = useDispatch();

  const { positions: allPositions, loading, error } = useSelector(
    (state) => state.positions
  );

  useEffect(() => {
    dispatch(fetchPositions());
  }, [dispatch]);

  if (loading && allPositions.length === 0) {
    return <h4 className="text-muted">Loading Positions...</h4>;
  }

  if (error) {
    return <p className="error-msg">{error}</p>;
  }

  if (allPositions.length === 0) {
    return (
      <div className="no-orders mx-auto mt-4">
        <h3>No Open Positions</h3>
        <p>Open positions appear here after placing simulated Buy trades from the Watchlist.</p>
      </div>
    );
  }

  return (
    <>
      <h3 className="title">Positions ({allPositions.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg.</th>
              <th>LTP</th>
              <th>P&amp;L</th>
              <th>Chg.</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {allPositions.map((stock) => {
              const currVal = stock.price * stock.qty;
              const pnl = currVal - stock.avg * stock.qty;
              const profitClass = pnl >= 0 ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={stock._id || stock.name}>
                  <td>{stock.product}</td>
                  <td>{stock.symbol || stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>₹{Number(stock.avg).toFixed(2)}</td>
                  <td>₹{Number(stock.price).toFixed(2)}</td>
                  <td className={profitClass}>₹{pnl.toFixed(2)}</td>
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

      {selectedStock && (
        <OrderWindow
          stock={selectedStock}
          closeWindow={() => setSelectedStock(null)}
        />
      )}
    </>
  );
};

export default Positions;
