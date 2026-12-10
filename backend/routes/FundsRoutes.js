const express = require("express");
const router = express.Router();
const { FundsModel } = require("../model/FundsModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { TradeModel } = require("../model/TradeModel");
const { authMiddleware } = require("../middleware/AuthMiddleware");
const { round2 } = require("../services/marketDataService");

const INITIAL_VIRTUAL_BALANCE = 100000;
const MAX_SINGLE_TRANSFER = 10000000;

const ensureFundsAccount = async (userId) => {
  let funds = await FundsModel.findOne({ userId });
  if (!funds) {
    funds = await FundsModel.create({
      userId,
      openingBalance: INITIAL_VIRTUAL_BALANCE,
      availableCash: INITIAL_VIRTUAL_BALANCE,
      usedMargin: 0,
      payIn: 0,
      payOut: 0,
      collateral: 0,
    });
  }
  return funds;
};

const parseValidAmount = (rawAmount) => {
  const parsed = Number(rawAmount);
  if (!Number.isFinite(parsed) || parsed <= 0 || parsed > MAX_SINGLE_TRANSFER) {
    return null;
  }
  return round2(parsed);
};

router.get("/", authMiddleware, async (req, res, next) => {
  try {
    const funds = await ensureFundsAccount(req.userId);
    return res.status(200).json(funds);
  } catch (err) {
    return next(err);
  }
});

router.post("/add", authMiddleware, async (req, res, next) => {
  try {
    const amount = parseValidAmount(req.body?.amount);
    if (!amount) {
      return res.status(400).json({
        success: false,
        message: `Enter a valid amount between ₹1 and ₹${MAX_SINGLE_TRANSFER.toLocaleString("en-IN")}`,
      });
    }

    await ensureFundsAccount(req.userId);

    const funds = await FundsModel.findOneAndUpdate(
      { userId: req.userId },
      {
        $inc: {
          availableCash: amount,
          openingBalance: amount,
          payIn: amount,
        },
      },
      { new: true }
    );

    funds.availableCash = round2(funds.availableCash);
    funds.openingBalance = round2(funds.openingBalance);
    funds.payIn = round2(funds.payIn);
    await funds.save();

    return res.status(200).json({
      success: true,
      message: "Virtual funds added successfully",
      funds,
    });
  } catch (err) {
    return next(err);
  }
});

router.post("/withdraw", authMiddleware, async (req, res, next) => {
  try {
    const amount = parseValidAmount(req.body?.amount);
    if (!amount) {
      return res.status(400).json({
        success: false,
        message: `Enter a valid amount between ₹1 and ₹${MAX_SINGLE_TRANSFER.toLocaleString("en-IN")}`,
      });
    }

    const existing = await ensureFundsAccount(req.userId);

    const funds = await FundsModel.findOneAndUpdate(
      { userId: req.userId, availableCash: { $gte: amount } },
      {
        $inc: {
          availableCash: -amount,
          openingBalance: -amount,
          payOut: amount,
        },
      },
      { new: true }
    );

    if (!funds) {
      return res.status(400).json({
        success: false,
        message: `Insufficient balance. Available ₹${existing.availableCash.toFixed(2)}`,
      });
    }

    funds.availableCash = round2(funds.availableCash);
    funds.openingBalance = round2(funds.openingBalance);
    funds.payOut = round2(funds.payOut);
    await funds.save();

    return res.status(200).json({
      success: true,
      message: "Virtual withdrawal successful",
      funds,
    });
  } catch (err) {
    return next(err);
  }
});

router.post("/reset", authMiddleware, async (req, res, next) => {
  try {
    await Promise.all([
      HoldingsModel.deleteMany({ userId: req.userId }),
      PositionsModel.deleteMany({ userId: req.userId }),
      OrdersModel.deleteMany({ userId: req.userId }),
      TradeModel.deleteMany({ userId: req.userId }),
    ]);

    const funds = await FundsModel.findOneAndUpdate(
      { userId: req.userId },
      {
        $set: {
          openingBalance: INITIAL_VIRTUAL_BALANCE,
          availableCash: INITIAL_VIRTUAL_BALANCE,
          usedMargin: 0,
          payIn: 0,
          payOut: 0,
          collateral: 0,
        },
      },
      { new: true, upsert: true }
    );

    return res.status(200).json({
      success: true,
      message: "Paper trading account reset to ₹1,00,000",
      funds,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
