import React, { useState, useContext, useMemo } from "react";
import { watchlist } from "../data/data";
import Tooltip from "@mui/material/Tooltip";
import Grow from "@mui/material/Grow";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import OrderWindow from "./OrderWindow";
import { DoughnutChart } from "./DoughnutChart";

const labels = watchlist.map((subArray) => subArray["name"]);

const WatchList = () => {
    const [selectedStock, setSelectedStock] = useState(null);
    const [search, setSearch] = useState("");

    const filteredWatchlist =
        search.trim() === "" ? watchlist.slice(0, 25)
            : watchlist.filter(
                (stock) =>
                    stock.name.toLowerCase().includes(search.toLowerCase()) ||
                    stock.symbol?.toLowerCase().includes(search.toLowerCase())
            );

    const labels = filteredWatchlist.map((stock) => stock.name);

    const data = {
        labels,
        datasets: [
            {
                label: 'Price',
                data: filteredWatchlist.map((stock) => stock.price),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.5)',
                    'rgba(54, 162, 235, 0.5)',
                    'rgba(255, 206, 86, 0.5)',
                    'rgba(75, 192, 192, 0.5)',
                    'rgba(153, 102, 255, 0.5)',
                    'rgba(255, 159, 64, 0.5)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div className="watchlist-container">
            <div className="search-container">
                <input
                    type="text"
                    name="search"
                    id="search"
                    placeholder="Search eg:infy,bse"
                    className="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <span className="counts"> {filteredWatchlist.length} / {watchlist.length}</span>
            </div>
            <ul className="list">
                {filteredWatchlist.map((stock, index) => {
                    return (
                        <WatchListItem stock={stock} key={index} selectedStock={selectedStock} setSelectedStock={setSelectedStock} />
                    )
                })}
            </ul>
            <DoughnutChart data={data} />
        </div>
    );
};

export default WatchList;

const WatchListItem = ({ stock, selectedStock, setSelectedStock, }) => {

    return (
        <li className={selectedStock?.name === stock.name ? "expanded" : ""}>
            <div className="item">
                <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
                <div className="itemInfo">
                    <span className="percent">{stock.percent}</span>
                    <span style={{ margin: "0 5px" }}>{stock.isDown ? (<KeyboardArrowDownIcon className="down" />) : (<KeyboardArrowUpIcon className="up" />)}</span>
                    <span className="price">{stock.price}</span>
                </div>
            </div>
            {(<WatchListActions stock={stock} setSelectedStock={setSelectedStock} popupOpen={selectedStock?.name === stock.name} />)}

            {selectedStock?.name === stock.name && (<OrderWindow stock={selectedStock} closeWindow={() => setSelectedStock(null)} />)}
        </li>
    )
}

const WatchListActions = ({ stock, setSelectedStock, popupOpen }) => {


    const handleBuyClick = () => {
        setSelectedStock({
            ...stock,
            mode: "BUY",
        });
    }

    const handleSellClick = () => {
        setSelectedStock({
            ...stock,
            mode: "SELL",
        });
    };

    return (
        <span className={`actions ${popupOpen ? "hide-actions" : ""}`}>
            <span>
                <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
                    <button className="buy" onClick={handleBuyClick}>
                        Buy
                    </button>
                </Tooltip>

                <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
                    <button className="sell" onClick={handleSellClick}>
                        Sell
                    </button>
                </Tooltip>
                <Tooltip title="Analytics (A)" placement="top" arrow TransitionComponent={Grow}>
                    <button><BarChartOutlinedIcon className="icon" /> </button>
                </Tooltip>
                <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
                    <button><MoreHorizIcon className="icon" /> </button>
                </Tooltip>
            </span>
        </span>
    )
}