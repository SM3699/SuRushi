const express = require("express");
const router = express.Router();

const { authMiddleware } = require("../middleware/AuthMiddleware");

const { FundsModel } = require("../model/FundsModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const User = require("../model/UsersModel");

router.get("/summary", authMiddleware, async (req, res) => {
    try {

        const userId = req.userId;

        const user = await User.findById(userId);
        const funds = await FundsModel.findOne({ userId });
        const holdings = await HoldingsModel.find({ userId });
        const positions = await PositionsModel.find({ userId });
        const orders = await OrdersModel.find({ userId });

        let investment = 0;
        let currentValue = 0;

        holdings.forEach((holding) => {
            investment += holding.avg * holding.qty;
            currentValue += holding.price * holding.qty;
        });

        const pnl = currentValue - investment;

        const pnlPercentage = investment === 0 ? 0 : (pnl / investment) * 100;

        res.json({
            userName: user.username,
            funds: {
                availableCash: funds.availableCash,
                usedMargin: funds.usedMargin,
                openingBalance: funds.openingBalance,
                availableMargin: funds.availableCash + funds.collateral,
            },

            holdings: {
                count: holdings.length,
                investment,
                currentValue,
                pnl,
                pnlPercentage,
            },

            positions: {
                count: positions.length,
            },

            orders: {
                today: orders.length,
            },
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
});

module.exports = router;