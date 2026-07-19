import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHoldings } from "../slices/HoldingsSlice";
import { VerticleGraph } from "./VerticalGraph";
import OrderWindow from "./OrderWindow";

const Holdings = () => {
  const [selectedStock, setSelectedStock] = useState(null);

  const dispatch = useDispatch();

  const allHoldings = useSelector(
    state => state.holdings.holdings
  );

  useEffect(() => {
    dispatch(fetchHoldings());
  }, [dispatch]);

  const labels = allHoldings.map(stock => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map(stock => stock.price),
        backgroundColor: "rgba(255,99,132,0.5)",
      },
    ],
  };

  let totalInvestment = 0;
  let currentValue = 0;

  allHoldings.forEach(stock => {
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
              <th>P&L</th>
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

              return (

                <tr key={stock._id}>

                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>₹{stock.avg.toFixed(2)}</td>
                  <td>₹{stock.price.toFixed(2)}</td>
                  <td>₹{currVal.toFixed(2)}</td>
                  <td className={profitClass}>₹{profit.toFixed(2)}</td>
                  <td className={profitClass}>{stock.net}</td>
                  <td>{stock.day}</td>
                  <td>
                    <div className="trade-actions">
                      <button className="buy-btn" onClick={() => setSelectedStock({ ...stock, mode: "BUY", })}>Buy</button>

                      <button className="sell-btn" onClick={() => setSelectedStock({ ...stock, mode: "SELL", })}>Sell</button>
                    </div>
                    {selectedStock?.name === stock.name && (<OrderWindow stock={selectedStock} closeWindow={() => setSelectedStock(null)} />)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row mt-3 mb-2">
        <div className="col">
          <h5>₹{totalInvestment.toFixed(2)}</h5>
          <p>Total Investment</p>
        </div>

        <div className="col">
          <h5>₹{currentValue.toFixed(2)}</h5>
          <p>Current Value</p>
        </div>

        <div className="col">
          <h5 className={pnlClass}>
            ₹{pnl.toFixed(2)} &nbsp;
            ({pnlPercentage.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticleGraph data={data} />
    </>

  );

};

export default Holdings;