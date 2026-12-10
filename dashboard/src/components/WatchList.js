import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Tooltip from "@mui/material/Tooltip";
import Grow from "@mui/material/Grow";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import OrderWindow from "./OrderWindow";
import StockAnalyticsModal from "./StockAnalyticsModal";
import { fetchMarketQuotes } from "../slices/MarketSlice";

const WatchList = () => {
  const dispatch = useDispatch();
  const { watchlist, loading, updatedAt } = useSelector((state) => state.market);

  const [selectedStock, setSelectedStock] = useState(null);
  const [analyticsStock, setAnalyticsStock] = useState(null);
  const [search, setSearch] = useState("");

  const filteredWatchlist =
    search.trim() === ""
      ? watchlist.slice(0, 25)
      : watchlist.filter(
          (stock) =>
            stock.name.toLowerCase().includes(search.toLowerCase()) ||
            stock.symbol?.toLowerCase().includes(search.toLowerCase())
        );

  return (
    <aside className="watchlist-container" aria-label="Stock Watchlist">
      <div className="search-container">
        <div className="search-input-wrap">
          <input
            type="text"
            name="search"
            id="watchlist-search"
            aria-label="Search NSE stocks"
            placeholder="Search NSE (eg: RELIANCE, TCS, INFY)"
            className="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="counts">
            {filteredWatchlist.length} / {watchlist.length}
          </span>
        </div>

        <div className="watchlist-meta">
          <span>
            {updatedAt
              ? `Updated ${new Date(updatedAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              : "Delayed quotes"}
          </span>
          <button
            type="button"
            className="refresh-quotes-btn"
            disabled={loading}
            onClick={() => dispatch(fetchMarketQuotes(true))}
            aria-label="Refresh stock prices"
          >
            <RefreshIcon style={{ fontSize: "15px" }} />
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      <ul className="list">
        {filteredWatchlist.length === 0 ? (
          <li className="text-center text-muted py-4">
            No matching instruments for &ldquo;{search}&rdquo;
          </li>
        ) : (
          filteredWatchlist.map((stock) => (
            <WatchListItem
              stock={stock}
              key={stock.symbol || stock.name}
              onSelectOrder={setSelectedStock}
              onSelectAnalytics={setAnalyticsStock}
            />
          ))
        )}
      </ul>

      {selectedStock && (
        <OrderWindow
          stock={selectedStock}
          closeWindow={() => setSelectedStock(null)}
        />
      )}

      {analyticsStock && (
        <StockAnalyticsModal
          stock={analyticsStock}
          onClose={() => setAnalyticsStock(null)}
          onTrade={(tradeStock) => {
            setAnalyticsStock(null);
            setSelectedStock(tradeStock);
          }}
        />
      )}
    </aside>
  );
};

export default WatchList;

const WatchListItem = ({ stock, onSelectOrder, onSelectAnalytics }) => {
  return (
    <li>
      <div className="item">
        <div>
          <p className={stock.isDown ? "down" : "up"}>{stock.symbol}</p>
          <small className="stock-subname">{stock.name}</small>
        </div>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          <span>
            {stock.isDown ? (
              <KeyboardArrowDownIcon className="down" />
            ) : (
              <KeyboardArrowUpIcon className="up" />
            )}
          </span>
          <span className="price">
            ₹{Number(stock.price).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      <span className="actions">
        <span>
          <Tooltip title="Buy" placement="top" arrow TransitionComponent={Grow}>
            <button
              type="button"
              className="buy"
              aria-label={`Buy ${stock.symbol}`}
              onClick={() => onSelectOrder({ ...stock, mode: "BUY" })}
            >
              Buy
            </button>
          </Tooltip>

          <Tooltip title="Sell" placement="top" arrow TransitionComponent={Grow}>
            <button
              type="button"
              className="sell"
              aria-label={`Sell ${stock.symbol}`}
              onClick={() => onSelectOrder({ ...stock, mode: "SELL" })}
            >
              Sell
            </button>
          </Tooltip>

          <Tooltip title="Price Chart & Analytics" placement="top" arrow TransitionComponent={Grow}>
            <button
              type="button"
              aria-label={`View ${stock.symbol} analytics`}
              onClick={() => onSelectAnalytics(stock)}
            >
              <BarChartOutlinedIcon className="icon" />
            </button>
          </Tooltip>
        </span>
      </span>
    </li>
  );
};
