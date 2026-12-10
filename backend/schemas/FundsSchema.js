const mongoose = require("mongoose");

const FundsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    openingBalance: {
      type: Number,
      default: 100000,
    },
    availableCash: {
      type: Number,
      default: 100000,
      min: 0,
    },
    usedMargin: {
      type: Number,
      default: 0,
      min: 0,
    },
    payIn: {
      type: Number,
      default: 0,
      min: 0,
    },
    payOut: {
      type: Number,
      default: 0,
      min: 0,
    },
    collateral: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = { FundsSchema };
