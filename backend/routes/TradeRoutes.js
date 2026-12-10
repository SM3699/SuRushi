const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middleware/AuthMiddleware");
const { TradeModel } = require("../model/TradeModel");

router.get("/allTrades", authMiddleware, async (req, res, next) => {
  try {
    const query = { userId: req.userId };
    if (req.query.side === "BUY" || req.query.side === "SELL") {
      query.side = req.query.side;
    }

    const trades = await TradeModel.find(query)
      .sort({ executedAt: -1 })
      .limit(200)
      .lean();

    return res.status(200).json(trades);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
