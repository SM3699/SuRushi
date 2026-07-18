const express = require("express");

const router = express.Router();
const { FundsModel } = require("../model/FundsModel");
const { authMiddleware } = require("../middleware/AuthMiddleware");

router.get("/", authMiddleware, async (req, res) => {

    try {
        const funds = await FundsModel.findOne({ userId: req.userId, });
        if (!funds) {
            funds = await FundsModel.create({
                userId: req.userId,
                openingBalance: 100000,
                availableCash: 100000,
                usedMargin: 0,
                payIn: 0,
                payOut: 0,
                collateral: 0,
            });
        }
        res.status(200).json(funds);
    }

    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
});

// Add Funds

router.post("/add", authMiddleware, async (req, res) => {

    try {
        const { amount } = req.body;

        if (!amount || Number(amount) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid Amount",
            });
        }

        const funds = await FundsModel.findOne({ userId: req.userId });

        funds.availableCash += Number(amount);
        funds.openingBalance += Number(amount);
        funds.payIn += Number(amount);

        await funds.save();

        res.json({
            success: true,
            message: "Funds Added Successfully",
            funds,
        });
    }

    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }

});

// Withdraw Funds

router.post("/withdraw", authMiddleware, async (req, res) => {

    try {
        const { amount } = req.body;

        if (!amount || Number(amount) <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid Amount",
            });
        }

        const funds = await FundsModel.findOne({ userId: req.userId });

        if (funds.availableCash < Number(amount)) {
            return res.status(400).json({
                success: false,
                message: "Insufficient Balance",
            });
        }

        funds.availableCash -= Number(amount);
        funds.openingBalance -= Number(amount);
        funds.payOut += Number(amount);

        await funds.save();

        res.json({
            success: true,
            message: "Withdrawal Successful",
            funds,
        });
    }

    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
});

module.exports = router;

