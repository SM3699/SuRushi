const mongoose = require("mongoose");

const TradeSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    product: {
        type: String,
        default: "CNC",
    },

    symbol: {
        type: String,
        required: true,
    },

    qty: {
        type: Number,
        required: true,
    },

    buyPrice: {
        type: Number,
        default: 0,
    },

    sellPrice: {
        type: Number,
        default: 0,
    },

    side: {
        type: String,
        enum: ["BUY", "SELL"],
        required: true,
    },

    amount: {
        type: Number,
        required: true,
    },

    realizedPnL: {
        type: Number,
        default: 0,
    },

    executedAt: {
        type: Date,
        default: Date.now,
    }

});

module.exports = { TradeSchema };