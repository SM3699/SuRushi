import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchHoldings = createAsyncThunk("holdings/fetchHoldings", async () => {
    const res = await axios.get("http://localhost:8080/api/holdings/allHoldings", { withCredentials: true });
    return res.data;
}
);

const holdingsSlice = createSlice({
    name: "holdings",
    initialState: {
        holdings: [],
        loading: false,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(fetchHoldings.pending, (state) => {
                state.loading = true;
            })

            .addCase(fetchHoldings.fulfilled, (state, action) => {
                state.loading = false;
                state.holdings = action.payload;
            })

            .addCase(fetchHoldings.rejected, (state) => {
                state.loading = false;
            });
    },
});

export default holdingsSlice.reducer;