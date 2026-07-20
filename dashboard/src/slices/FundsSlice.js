import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import API_URL from "../config/api";

export const fetchFunds = createAsyncThunk("funds/fetchFunds", async () => {
    const res = await axios.get(`${API_URL}/api/funds`, { withCredentials: true });
    return res.data;
}
);

const fundsSlice = createSlice({
    name: "funds",
    initialState: {
        funds: null,
        loading: false,
    },

    reducers: {},

    extraReducers: (builder) => {

        builder
            .addCase(fetchFunds.pending, (state) => {
                state.loading = true;
            })

            .addCase(fetchFunds.fulfilled, (state, action) => {
                state.loading = false;
                state.funds = action.payload;
            })

            .addCase(fetchFunds.rejected, (state) => {
                state.loading = false;
            });
    },
});

export default fundsSlice.reducer;