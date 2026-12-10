const express = require("express");
const router = express.Router();
const { OrdersModel } = require("../model/OrdersModel");
const { authMiddleware } = require("../middleware/AuthMiddleware");

router.get("/allOrders", authMiddleware, async (req, res, next) => {
  try {
    const query = { userId: req.userId };
    if (req.query.mode === "BUY" || req.query.mode === "SELL") {
      query.mode = req.query.mode;
    }

    const orders = await OrdersModel.find(query)
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    return res.status(200).json(orders);
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
