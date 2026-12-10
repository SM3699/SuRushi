const express = require("express");
const router = express.Router();
const { PositionsModel } = require("../model/PositionsModel");
const { authMiddleware } = require("../middleware/AuthMiddleware");
const { getQuotesMap, round2 } = require("../services/marketDataService");
const {
  AppError,
  executeBuyOrder,
  executeSellOrder,
} = require("../services/orderService");

router.get("/allPositions", authMiddleware, async (req, res, next) => {
  try {
    const [allPositions, quotesResult] = await Promise.all([
      PositionsModel.find({ userId: req.userId }).lean(),
      getQuotesMap(),
    ]);

    const enriched = allPositions.map((position) => {
      const lookupKey = (position.symbol || position.name || "").toLowerCase();
      const quote = quotesResult.map.get(lookupKey);
      const ltp = quote ? quote.price : position.price;
      const invested = position.avg * position.qty;
      const netPct = invested > 0 ? round2(((ltp * position.qty - invested) / invested) * 100) : 0;

      return {
        ...position,
        symbol: quote?.symbol || position.symbol || position.name,
        price: ltp,
        net: `${netPct >= 0 ? "+" : ""}${netPct.toFixed(2)}%`,
        day: quote ? quote.percent : position.day || "0.00%",
        isLoss: quote ? quote.isDown : netPct < 0,
      };
    });

    return res.status(200).json(enriched);
  } catch (err) {
    return next(err);
  }
});

router.post("/buyStock", authMiddleware, async (req, res, next) => {
  try {
    const { product, name, symbol, qty } = req.body || {};
    const result = await executeBuyOrder({
      userId: req.userId,
      product,
      name,
      symbol,
      qty,
    });

    return res.status(200).json({
      success: true,
      message: `Buy order executed for ${result.order.qty} ${result.order.name} at ₹${result.executedPrice.toFixed(2)}`,
      position: result.position,
      order: result.order,
      funds: result.funds,
    });
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({
        success: false,
        message: err.message,
      });
    }
    return next(err);
  }
});

router.post("/sellStock", authMiddleware, async (req, res, next) => {
  try {
    const { product, name, symbol, qty } = req.body || {};
    const result = await executeSellOrder({
      userId: req.userId,
      product,
      name,
      symbol,
      qty,
    });

    return res.status(200).json({
      success: true,
      message: `Sell order executed for ${result.order.qty} ${result.order.name} at ₹${result.executedPrice.toFixed(2)} (Realised P&L: ₹${result.realizedPnL.toFixed(2)})`,
      order: result.order,
      funds: result.funds,
      realizedPnL: result.realizedPnL,
    });
  } catch (err) {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({
        success: false,
        message: err.message,
      });
    }
    return next(err);
  }
});

module.exports = router;
