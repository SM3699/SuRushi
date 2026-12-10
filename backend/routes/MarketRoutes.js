const express = require("express");
const router = express.Router();
const {
  getMarketSnapshot,
  getHistoricalChart,
} = require("../services/marketDataService");

router.get("/quotes", async (req, res, next) => {
  try {
    const forceRefresh = req.query.refresh === "true";
    const snapshot = await getMarketSnapshot({ forceRefresh });
    return res.status(200).json({
      success: true,
      ...snapshot,
    });
  } catch (err) {
    return next(err);
  }
});

router.get("/history/:symbol", async (req, res, next) => {
  try {
    const range = req.query.range || "1mo";
    const chart = await getHistoricalChart(req.params.symbol, range);
    if (!chart) {
      return res.status(404).json({
        success: false,
        message: "Instrument not found",
      });
    }
    return res.status(200).json({
      success: true,
      ...chart,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
