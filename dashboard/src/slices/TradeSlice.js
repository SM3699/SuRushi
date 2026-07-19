import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchTrades = createAsyncThunk("trades/fetchTrades", async () => {
    const res = await axios.get("http://localhost:8080/api/trades/allTrades", { withCredentials: true });
    return res.data;
}
);

const tradeSlice = createSlice({

    name: "trades",
    initialState: {
        trades: [],
        loading: false,
    },

    reducers: {},

    extraReducers: (builder) => {

        builder

            .addCase(fetchTrades.pending, (state) => {
                state.loading = true;
            })

            .addCase(fetchTrades.fulfilled, (state, action) => {
                state.loading = false;
                state.trades = action.payload;
            })

            .addCase(fetchTrades.rejected, (state) => {
                state.loading = false;
            });
    }
});

export default tradeSlice.reducer;