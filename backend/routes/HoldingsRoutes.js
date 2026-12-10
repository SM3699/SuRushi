const express = require("express");
const router = express.Router();
const { HoldingsModel } = require("../model/HoldingsModel");
const { authMiddleware } = require("../middleware/AuthMiddleware");
const { getQuotesMap, round2 } = require("../services/marketDataService");

router.get("/allHoldings", authMiddleware, async (req, res, next) => {
  try {
    const [holdings, quotesResult] = await Promise.all([
      HoldingsModel.find({ userId: req.userId }).lean(),
      getQuotesMap(),
    ]);

    const enriched = holdings.map((holding) => {
      const lookupKey = (holding.symbol || holding.name || "").toLowerCase();
      const quote = quotesResult.map.get(lookupKey);
      const ltp = quote ? quote.price : holding.price;
      const invested = holding.avg * holding.qty;
      const netPct = invested > 0 ? round2(((ltp * holding.qty - invested) / invested) * 100) : 0;

      return {
        ...holding,
        symbol: quote?.symbol || holding.symbol || holding.name,
        price: ltp,
        net: `${netPct >= 0 ? "+" : ""}${netPct.toFixed(2)}%`,
        day: quote ? quote.percent : holding.day || "0.00%",
        isDown: quote ? quote.isDown : netPct < 0,
        priceSource: quotesResult.source,
      };
    });

    return res.status(200).json(enriched);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
