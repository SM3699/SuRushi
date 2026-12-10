import React from "react";

function Award() {
  return (
    <div className="container my-5">
      <div className="row align-items-center gy-4">
        <div className="col-12 col-md-6 p-3 p-md-4">
          <img
            src="media/images/largestBroker.svg"
            alt="Simulated market analytics illustration"
            className="img-fluid"
          />
        </div>
        <div className="col-12 col-md-6 p-3 p-md-5">
          <h2 className="headingTitle">Learn Indian Equities Safely</h2>
          <p className="mt-3 text-muted">
            Build confidence before risking real capital by practicing across core simulated market workflows:
          </p>
          <div className="row">
            <div className="col-6 my-3">
              <ul>
                <li><p>50 NIFTY Equities</p></li>
                <li><p>Delayed NSE Quotes</p></li>
                <li><p>Virtual ₹1,00,000 Wallet</p></li>
              </ul>
            </div>
            <div className="col-6 my-3">
              <ul>
                <li><p>Holdings &amp; Positions</p></li>
                <li><p>Realised &amp; Unrealised P&amp;L</p></li>
                <li><p>Order &amp; Trade Book</p></li>
              </ul>
            </div>
          </div>
          <img
            src="media/images/pressLogos.png"
            alt="Supported market concepts"
            style={{ width: "95%" }}
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  );
}

export default Award;
