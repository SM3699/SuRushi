import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import API_URL from "../config/api";

export const fetchOrders = createAsyncThunk("orders/fetchOrders", async () => {
    const res = await axios.get(`${API_URL}/api/orders/allOrders`, { withCredentials: true, });
    return res.data;
}
);

const ordersSlice = createSlice({
    name: "orders",
    initialState: {
        orders: [],
        loading: false,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(fetchOrders.pending, (state) => {
                state.loading = true;
            })

            .addCase(fetchOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload;
            })

            .addCase(fetchOrders.rejected, (state) => {
                state.loading = false;
            });
    },
});

export default ordersSlice.reducer;