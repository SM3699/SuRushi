import React from "react";
import Menu from "./Menu";

const TopBar = () => {
  return (
    <div className="topbar-container">
      <div className="indices-container">

        <div className="indices-scroll">

          <div className="index-card">
            <p className="index-name">NIFTY 50</p>
            <h4 className="index-value">24,098.75</h4>
            <span className="loss">-0.02%</span>
          </div>

          <div className="index-card">
            <p className="index-name">SENSEX</p>
            <h4 className="index-value">77,186.87</h4>
            <span className="profit">+0.15%</span>
          </div>

          <div className="index-card">
            <p className="index-name">BANKNIFTY</p>
            <h4 className="index-value">52,986.25</h4>
            <span className="profit">+0.42%</span>
          </div>

          <div className="index-card">
            <p className="index-name">FINNIFTY</p>
            <h4 className="index-value">24,421.15</h4>
            <span className="loss">-0.18%</span>
          </div>

          <div className="index-card">
            <p className="index-name">MIDCAPNIFTY</p>
            <h4 className="index-value">13,725.55</h4>
            <span className="profit">+0.61%</span>
          </div>

          <div className="index-card">
            <p className="index-name">NIFTYNEXT50</p>
            <h4 className="index-value">68,985.30</h4>
            <span className="profit">+0.32%</span>
          </div>

          <div className="index-card">
            <p className="index-name">NIFTYIT</p>
            <h4 className="index-value">37,422.15</h4>
            <span className="loss">-0.51%</span>
          </div>

          <div className="index-card">
            <p className="index-name">AUTO</p>
            <h4 className="index-value">22,184.80</h4>
            <span className="profit">+0.26%</span>
          </div>

        </div>

      </div>

      <Menu />
    </div>
  );
};

export default TopBar;