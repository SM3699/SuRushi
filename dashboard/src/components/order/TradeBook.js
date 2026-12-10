import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTrades } from "../../slices/TradeSlice";

const TradeBook = () => {
  const dispatch = useDispatch();
  const { trades, loading } = useSelector((state) => state.trades);
  const [sideFilter, setSideFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchTrades());
  }, [dispatch]);

  if (loading && trades.length === 0) {
    return <h4 className="text-muted">Loading Trade Book...</h4>;
  }

  if (!trades.length) {
    return (
      <div className="no-orders mx-auto mt-4">
        <h3>No Trades Yet</h3>
        <p>Executed simulated Buy and Sell fills will appear here with realized P&amp;L.</p>
      </div>
    );
  }

  const sellTrades = trades.filter((t) => t.side === "SELL");
  const totalRealizedPnL = sellTrades.reduce(
    (sum, t) => sum + Number(t.realizedPnL || 0),
    0
  );
  const winningSells = sellTrades.filter((t) => Number(t.realizedPnL || 0) > 0).length;
  const winRate =
    sellTrades.length > 0 ? ((winningSells / sellTrades.length) * 100).toFixed(1) : "—";

  const filtered = trades.filter((trade) => {
    const matchesSide = sideFilter === "ALL" || trade.side === sideFilter;
    const matchesSearch =
      !search.trim() ||
      (trade.symbol || "").toLowerCase().includes(search.trim().toLowerCase());
    return matchesSide && matchesSearch;
  });

  return (
    <>
      <div className="holdings-summary-row mb-4">
        <div className="summary-card">
          <h5>Total Executed Trades</h5>
          <h2>{trades.length}</h2>
        </div>
        <div className="summary-card">
          <h5>Total Realised P&amp;L</h5>
          <h2 className={totalRealizedPnL >= 0 ? "profit" : "loss"}>
            ₹{totalRealizedPnL.toFixed(2)}
          </h2>
        </div>
        <div className="summary-card">
          <h5>Sell Win Rate</h5>
          <h2>{winRate === "—" ? "—" : `${winRate}%`}</h2>
        </div>
      </div>

      <div className="table-toolbar">
        <h3 className="title mb-0">Trade Book ({filtered.length})</h3>
        <div className="toolbar-controls">
          <div className="filter-pills">
            {["ALL", "BUY", "SELL"].map((side) => (
              <button
                key={side}
                type="button"
                className={`filter-pill ${sideFilter === side ? "active" : ""}`}
                onClick={() => setSideFilter(side)}
              >
                {side}
              </button>
            ))}
          </div>
          <input
            type="text"
            className="toolbar-search"
            placeholder="Filter by symbol..."
            aria-label="Filter trades by symbol"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Instrument</th>
              <th>Side</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Amount</th>
              <th>Realised P&amp;L</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((trade) => (
              <tr key={trade._id}>
                <td>{new Date(trade.executedAt).toLocaleString()}</td>
                <td>{trade.symbol}</td>
                <td className={trade.side === "BUY" ? "profit" : "loss"}>{trade.side}</td>
                <td>{trade.qty}</td>
                <td>
                  ₹
                  {trade.side === "BUY"
                    ? Number(trade.buyPrice).toFixed(2)
                    : Number(trade.sellPrice).toFixed(2)}
                </td>
                <td>₹{Number(trade.amount).toFixed(2)}</td>
                <td className={trade.realizedPnL >= 0 ? "profit" : "loss"}>
                  {trade.side === "SELL" ? `₹${Number(trade.realizedPnL).toFixed(2)}` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default TradeBook;
