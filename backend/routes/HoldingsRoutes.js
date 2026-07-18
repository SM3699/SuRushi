const express = require("express");
const router = express.Router();
const { HoldingsModel } = require("../model/HoldingsModel");
const { authMiddleware } = require("../middleware/AuthMiddleware");

router.get("/allHoldings", authMiddleware, async (req, res) => {
    try {
        const holdings = await HoldingsModel.find({userId: req.userId});

        res.status(200).json(holdings);
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
});

module.exports = router;