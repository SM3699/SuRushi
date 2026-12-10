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
    trim: true,
  },
  qty: {
    type: Number,
    required: true,
    min: 1,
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
  },
});

TradeSchema.index({ userId: 1, executedAt: -1 });

module.exports = { TradeSchema };
