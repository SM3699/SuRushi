import React from "react";

function Hero() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row text-center p-3 mt-4 mb-4">
        <div className="col-12">
          <h2 className="headingTitle mt-3 fs-3">Simulated Pricing &amp; Charges</h2>
          <p className="mt-1 pt-1 fs-5" style={{ color: "#6b7280" }}>
            ₹0 actual fees in SuRushi simulations, alongside standard Indian market fee benchmarks
          </p>
        </div>
      </div>

      <div className="row text-center mt-4 mb-5 gy-4">
        <div className="col-12 col-md-4 px-4">
          <img
            src="media/images/pricing0.svg"
            alt="Zero simulated brokerage"
            className="img-fluid mb-3"
            style={{ maxWidth: "200px", height: "auto" }}
          />
          <h3 className="headingTitle fs-4">Simulated Equity Trades</h3>
          <p className="black-60 pt-2">
            All simulated NSE equity buy and sell orders on SuRushi incur ₹0 actual brokerage and use virtual INR only.
          </p>
        </div>

        <div className="col-12 col-md-4 px-4">
          <img
            src="media/images/pricing-other-trades.svg"
            alt="Reference intraday and derivatives fee benchmark"
            className="img-fluid mb-3"
            style={{ maxWidth: "200px", height: "auto" }}
          />
          <h3 className="headingTitle fs-4">Typical Broker Benchmark</h3>
          <p className="black-60 pt-2">
            Real discount brokers typically charge flat ₹20 or 0.03% (whichever is lower) on intraday/F&amp;O orders—shown here for reference.
          </p>
        </div>

        <div className="col-12 col-md-4 px-4">
          <img
            src="media/images/pricing0.svg"
            alt="Free virtual account"
            className="img-fluid mb-3"
            style={{ maxWidth: "200px", height: "auto" }}
          />
          <h3 className="headingTitle fs-4">Free Paper Account</h3>
          <p className="black-60 pt-2">
            Start with ₹1,00,000 in virtual capital, add or withdraw simulated cash anytime, and reset your portfolio for free.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
