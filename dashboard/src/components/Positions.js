import React, { useState, useEffect } from "react";
// import { positions } from "../data/data";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { fetchPositions } from "../slices/PositionsSlice";
import OrderWindow from "./OrderWindow";

const Positions = () => {
    const [selectedStock, setSelectedStock] = useState(null);

    const dispatch = useDispatch();

    const allPositions = useSelector(
        state => state.positions.positions
    );

    useEffect(() => {
        dispatch(fetchPositions());
    }, [dispatch]);

    return (
        <>
            <h3 className="title">Positions ({allPositions.length})</h3>

            <div className="order-table">
                <table>
                    <tr>
                        <th>Product</th>
                        <th>Instrument</th>
                        <th>Qty.</th>
                        <th>Avg.</th>
                        <th>LTP</th>
                        <th>P&L</th>
                        <th>Chg.</th>
                        <th>Action</th>
                    </tr>

                    {allPositions.map((stock, index) => {
                        const currVal = stock.price * stock.qty;
                        const isProfit = currVal - stock.avg * stock.qty >= 0.0;
                        const profitClass = isProfit ? "profit" : "loss";
                        const dayClass = stock.isLoss ? "loss" : "profit";

                        return (
                            <tr key={index}>
                                <th>{stock.product}</th>
                                <th>{stock.name}</th>
                                <th>{stock.qty}</th>
                                <th>{stock.avg.toFixed(2)}</th>
                                <th>{stock.price.toFixed(2)}</th>
                                <td className={profitClass}>{(currVal - stock.avg * stock.qty).toFixed(2)}</td>
                                <th className={dayClass}>{stock.day}</th>
                                <td>
                                    <div className="trade-actions">
                                        <button className="buy-btn" onClick={() => setSelectedStock({ ...stock, mode: "BUY", })}>Buy</button>

                                        <button className="sell-btn" onClick={() => setSelectedStock({ ...stock, mode: "SELL", })}>Sell</button>
                                    </div>
                                    {selectedStock?.name === stock.name && (<OrderWindow stock={selectedStock} closeWindow={() => setSelectedStock(null)} />)}
                                </td>
                            </tr>
                        )
                    })}

                </table>
            </div>
        </>
    );
};

export default Positions;