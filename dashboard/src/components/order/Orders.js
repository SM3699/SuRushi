import React, { useState } from "react";
import OrdersTable from "./OrdersTable";
import TradeBook from "./TradeBook";
import "./Orders.css"

const Orders = () => {

    const [activeTab, setActiveTab] = useState("orders");

    return (
        <div>
            <div className="order-tabs">

                <button className={activeTab === "orders" ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab("orders")}>Orders</button>

                <button className={activeTab === "trades" ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab("trades")}>Trade Book</button>

            </div>
            {activeTab === "orders" ? <OrdersTable /> : <TradeBook />}

        </div>
    );
};

export default Orders;