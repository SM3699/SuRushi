const express = require("express");
const router = express.Router();

const { authMiddleware } = require("../middleware/AuthMiddleware");

const { TradeModel } = require("../model/TradeModel");

router.get("/allTrades", authMiddleware, async (req, res) => {
    try {
        const trades = await TradeModel.find({userId: req.userId}).sort({ executedAt: -1 });
        res.json(trades);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
});

module.exports = router;