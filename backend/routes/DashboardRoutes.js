const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middleware/AuthMiddleware");
const { FundsModel } = require("../model/FundsModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { TradeModel } = require("../model/TradeModel");
const User = require("../model/UsersModel");
const { getQuotesMap, round2 } = require("../services/marketDataService");

router.get("/summary", authMiddleware, async (req, res, next) => {
  try {
    const userId = req.userId;
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [user, existingFunds, holdings, positions, totalOrders, todayOrders, trades, quotesResult] =
      await Promise.all([
        User.findById(userId).select("_id username email").lean(),
        FundsModel.findOne({ userId }).lean(),
        HoldingsModel.find({ userId }).lean(),
        PositionsModel.find({ userId }).lean(),
        OrdersModel.countDocuments({ userId }),
        OrdersModel.countDocuments({ userId, createdAt: { $gte: startOfToday } }),
        TradeModel.find({ userId, side: "SELL" }).select("realizedPnL").lean(),
        getQuotesMap(),
      ]);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    let funds = existingFunds;
    if (!funds) {
      funds = await FundsModel.create({
        userId,
        openingBalance: 100000,
        availableCash: 100000,
        usedMargin: 0,
        payIn: 0,
        payOut: 0,
        collateral: 0,
      });
    }

    let investment = 0;
    let currentValue = 0;

    const allocation = holdings.map((holding) => {
      const key = (holding.symbol || holding.name || "").toLowerCase();
      const quote = quotesResult.map.get(key);
      const ltp = quote ? quote.price : holding.price;
      const holdingInvested = holding.avg * holding.qty;
      const holdingValue = ltp * holding.qty;
      investment += holdingInvested;
      currentValue += holdingValue;

      return {
        symbol: quote?.symbol || holding.symbol || holding.name,
        value: round2(holdingValue),
      };
    });

    investment = round2(investment);
    currentValue = round2(currentValue);
    const pnl = round2(currentValue - investment);
    const pnlPercentage = investment === 0 ? 0 : round2((pnl / investment) * 100);
    const realizedPnL = round2(
      trades.reduce((acc, t) => acc + Number(t.realizedPnL || 0), 0)
    );

    return res.status(200).json({
      userName: user.username,
      funds: {
        availableCash: round2(funds.availableCash),
        usedMargin: round2(funds.usedMargin),
        openingBalance: round2(funds.openingBalance),
        availableMargin: round2(funds.availableCash + funds.collateral),
      },
      holdings: {
        count: holdings.length,
        investment,
        currentValue,
        pnl,
        pnlPercentage,
        allocation,
      },
      positions: {
        count: positions.length,
      },
      orders: {
        today: todayOrders,
        total: totalOrders,
      },
      realizedPnL,
      marketSource: quotesResult.source,
      marketUpdatedAt: quotesResult.updatedAt,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
