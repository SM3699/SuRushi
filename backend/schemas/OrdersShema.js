const mongoose = require("mongoose");

const OrdersSchema = new mongoose.Schema({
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
    trim: true,
    uppercase: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  qty: {
    type: Number,
    required: true,
    min: 1,
  },
  price: {
    type: Number,
    required: true,
    min: 0.01,
  },
  mode: {
    type: String,
    enum: ["BUY", "SELL"],
    required: true,
  },
  status: {
    type: String,
    enum: ["PENDING", "COMPLETED", "CANCELLED"],
    default: "COMPLETED",
  },
  orderType: {
    type: String,
    enum: ["MARKET", "LIMIT"],
    default: "MARKET",
  },
  executedPrice: {
    type: Number,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

OrdersSchema.index({ userId: 1, createdAt: -1 });

module.exports = { OrdersSchema };
