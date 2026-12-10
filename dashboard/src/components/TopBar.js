import React from "react";
import { useSelector } from "react-redux";
import Menu from "./Menu";

const DEFAULT_INDICES = [
  { name: "NIFTY 50", price: 25719.45, percent: "-0.94%", isDown: true },
  { name: "SENSEX", price: 83968.29, percent: "-0.64%", isDown: true },
  { name: "BANKNIFTY", price: 63869.55, percent: "-0.66%", isDown: true },
  { name: "NIFTY IT", price: 34495.1, percent: "-1.85%", isDown: true },
  { name: "NIFTY AUTO", price: 28235.9, percent: "-0.08%", isDown: true },
];

const TopBar = ({ user }) => {
  const storeIndices = useSelector((state) => state.market.indices);
  const indices = storeIndices && storeIndices.length > 0 ? storeIndices : DEFAULT_INDICES;

  return (
    <header className="topbar-container">
      <div className="indices-container" aria-label="Market Indices">
        <div className="indices-scroll">
          {indices.map((idx) => (
            <div className="index-card" key={idx.name}>
              <p className="index-name">{idx.name}</p>
              <h4 className="index-value">
                {Number(idx.price).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h4>
              <span className={idx.isDown ? "loss" : "profit"}>{idx.percent}</span>
            </div>
          ))}
        </div>
      </div>

      <Menu user={user} />
    </header>
  );
};

export default TopBar;
