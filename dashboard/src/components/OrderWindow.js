import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./OrderWindow.css";
import { useDispatch } from "react-redux";
import { fetchPositions } from "../slices/PositionsSlice";
import { fetchOrders } from "../slices/OrdersSlice";
import { fetchHoldings } from "../slices/HoldingsSlice";
import { fetchFunds } from "../slices/FundsSlice";
import { fetchTrades } from "../slices/TradeSlice";
import API_URL from "../config/api";

const OrderWindow = ({ stock, closeWindow }) => {
    const dispatch = useDispatch();
    const [stockQuantity, setStockQuantity] = useState(1);
    const [stockPrice, setStockPrice] = useState(stock.price);
    const [error, setError] = useState("");

    const isBuy = stock.mode === "BUY";

    const handleOrderClick = async () => {
        try {

            const url =
                stock.mode === "BUY"
                    ? `${API_URL}/api/positions/buyStock`
                    : `${API_URL}/api/positions/sellStock`;

            const response = await axios.post(url, {
                product: "CNC",
                name: stock.name,
                qty: Number(stockQuantity),
                price: Number(stockPrice),
            },
                {
                    withCredentials: true,
                }
            );
            await dispatch(fetchPositions());
            await dispatch(fetchOrders());
            await dispatch(fetchHoldings());
            await dispatch(fetchFunds());
            await dispatch(fetchTrades());
            alert(response.data.message);

            closeWindow();

        } catch (err) {

            if (err.response) {
                setError(err.response.data.message);
            } else {
                setError("Something went wrong!");
            }

            console.error(err);
        }

    };

    const handleCancelClick = () => {
        closeWindow();
    };

    const handleStockQty = (event) => {
        setStockQuantity(event.target.value);
    }

    const handleStockPrice = (event) => {
        setStockPrice(event.target.value);
    }

    return (
    <div className="order-window">

        <div className={`order-header ${isBuy ? "buy-header" : "sell-header"}`}>

            <div>
                <h3>{stock.name}</h3>
                <small>NSE • CNC</small>
            </div>

            <span className="order-type">{isBuy ? "BUY" : "SELL"}</span>

        </div>

        <div className="regular-order">

            <div className="market-price">
                <span>Market Price</span>
                <h2>₹{Number(stockPrice).toLocaleString("en-IN")}</h2>
            </div>

            <div className="inputs">

                <fieldset>
                    <legend>Quantity</legend>

                    <input
                        type="number"
                        value={stockQuantity}
                        onChange={handleStockQty}
                    />

                </fieldset>

                <fieldset>
                    <legend>Price</legend>

                    <input
                        type="number"
                        value={stockPrice}
                        onChange={handleStockPrice}
                    />
                </fieldset>

            </div>

            <div className="order-summary">

                <div>
                    <span>Estimated Cost</span>
                    <strong>₹{(stockQuantity * stockPrice).toLocaleString("en-IN")}</strong>
                </div>
            </div>
            {error && (<p className="error-msg">{error}</p>)}

        </div>

        <div className="buttons">

            <button className={`btn ${isBuy ? "btn-blue" : "btn-red"}`}onClick={handleOrderClick}>{isBuy ? "Buy" : "Sell"}</button>

            <button className="btn btn-grey"onClick={handleCancelClick}>Cancel</button>

        </div>

    </div>
);
};

export default OrderWindow;