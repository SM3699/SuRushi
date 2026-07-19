import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTrades } from "../../slices/TradeSlice";

const TradeBook = () => {
    const dispatch = useDispatch();

    const trades = useSelector(
        state => state.trades.trades
    );

    useEffect(() => {
        dispatch(fetchTrades());
    }, [dispatch]);

    if (!trades.length) {

        return (
            <div className="no-orders">
                <p>No Trades Yet</p>
            </div>
        );
    }

    return (

        <>
            <h3 className="title">Trade Book ({trades.length})</h3>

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
                            <th>P&L</th>
                        </tr>
                    </thead>

                    <tbody>

                        {
                            trades.map((trade) => {
                                return (
                                    <tr key={trade._id}>

                                        <td>{new Date(trade.executedAt).toLocaleString()}</td>
                                        <td>{trade.symbol}</td>
                                        <td className={trade.side === "BUY" ? "profit" : "loss"}>{trade.side}</td>
                                        <td>{trade.qty}</td>
                                        <td>₹{trade.side === "BUY" ? trade.buyPrice.toFixed(2) : trade.sellPrice.toFixed(2)}</td>
                                        <td>₹{trade.amount.toFixed(2)}</td>
                                        <td className={trade.realizedPnL >= 0 ? "profit" : "loss"}>₹{trade.realizedPnL.toFixed(2)}</td>

                                    </tr>
                                );
                            })
                        }

                    </tbody>
                </table>
            </div>
        </>
    );
};

export default TradeBook;