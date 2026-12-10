import { configureStore } from "@reduxjs/toolkit";
import positionsReducer from "../slices/PositionsSlice";
import ordersReducer from "../slices/OrdersSlice";
import holdingsReducer from "../slices/HoldingsSlice";
import fundsReducer from "../slices/FundsSlice";
import dashboardReducer from "../slices/DashboardSlice";
import tradeReducer from "../slices/TradeSlice";
import marketReducer from "../slices/MarketSlice";

export const store = configureStore({
  reducer: {
    positions: positionsReducer,
    orders: ordersReducer,
    holdings: holdingsReducer,
    funds: fundsReducer,
    dashboard: dashboardReducer,
    trades: tradeReducer,
    market: marketReducer,
  },
});
