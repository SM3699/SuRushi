const express = require("express");
const router = express.Router();
const { PositionsModel } = require("../model/PositionsModel");
const { authMiddleware } = require("../middleware/AuthMiddleware");
const { OrdersModel } = require("../model/OrdersModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { FundsModel } = require("../model/FundsModel");
const { TradeModel } = require("../model/TradeModel");
// Get all positions
router.get("/allPositions", authMiddleware, async (req, res) => {
    try {
        const allPositions = await PositionsModel.find({ userId: req.userId });
        res.json(allPositions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Buy Stock
router.post("/buyStock", authMiddleware, async (req, res) => {
    try {
        const { product, name, qty, price } = req.body;

        const totalAmount = Number(qty) * Number(price);
        const funds = await FundsModel.findOne({ userId: req.userId, });

        if (!funds) {
            return res.status(404).json({
                success: false,
                message: "You not having enough fund....",
            });
        }

        if (funds.availableCash < totalAmount) {
            return res.status(400).json({
                success: false,
                message: "Insufficient Funds",
            });
        }

        let position = await PositionsModel.findOne({ userId: req.userId, name });

        if (position) {
            const totalQty = position.qty + Number(qty);
            const avgPrice = ((position.avg * position.qty) + (Number(price) * Number(qty))) / totalQty;
            position.qty = totalQty;
            position.avg = avgPrice;
            position.price = Number(price);

            await position.save();

            await OrdersModel.create({
                userId: req.userId,
                product,
                name,
                qty: Number(qty),
                price: Number(price),
                executedPrice: Number(price),
                mode: "BUY",
                status: "COMPLETED",
                orderType: "MARKET",
            });

            await TradeModel.create({
                userId: req.userId,
                product,
                symbol: name,
                qty: Number(qty),
                buyPrice: Number(price),
                amount: Number(price) * Number(qty),
                side: "BUY",
            });

            let holding = await HoldingsModel.findOne({ userId: req.userId, name });

            if (holding) {
                const totalQty = holding.qty + Number(qty);
                const avgPrice = ((holding.avg * holding.qty) + (Number(price) * Number(qty))) / totalQty;
                holding.qty = totalQty;
                holding.avg = avgPrice;
                holding.price = Number(price);

                await holding.save();
            } else {
                holding = new HoldingsModel({
                    userId: req.userId,
                    name,
                    qty: Number(qty),
                    avg: Number(price),
                    price: Number(price),
                    net: "0.00%",
                    day: "0.00%",

                });

                await holding.save();
            }

        } else {

            position = new PositionsModel({
                userId: req.userId,
                product,
                name,
                qty: Number(qty),
                avg: Number(price).toFixed(2),
                price: Number(price),
                day: "0.00%",
                isLoss: false,
            });

            await position.save();

            await OrdersModel.create({
                userId: req.userId,
                product,
                name,
                qty: Number(qty),
                price: Number(price),
                executedPrice: Number(price),
                mode: "BUY",
                status: "COMPLETED",
                orderType: "MARKET",
            });

            await TradeModel.create({
                userId: req.userId,
                product,
                symbol: name,
                qty: Number(qty),
                buyPrice: Number(price),
                amount: Number(price) * Number(qty),
                side: "BUY",
            });


            let holding = await HoldingsModel.findOne({ userId: req.userId, name });

            if (holding) {
                const totalQty = holding.qty + Number(qty);
                const avgPrice = ((holding.avg * holding.qty) + (Number(price) * Number(qty))) / totalQty;
                holding.qty = totalQty;
                holding.avg = avgPrice;
                holding.price = Number(price);
                await holding.save();
            } else {
                holding = new HoldingsModel({
                    userId: req.userId,
                    name,
                    qty: Number(qty),
                    avg: Number(price),
                    price: Number(price),
                    net: "0.00%",
                    day: "0.00%",
                });
                await holding.save();
            }
        }

        // funds Update
        funds.availableCash -= totalAmount;
        funds.usedMargin += totalAmount;
        await funds.save();

        res.status(200).json({
            success: true,
            message: "Buy Order Placed Successfully",
            position,
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
});

router.post("/sellStock", authMiddleware, async (req, res) => {
    const { name, qty, price } = req.body;

    const totalAmount = Number(qty) * Number(price);
    const funds = await FundsModel.findOne({ userId: req.userId, });

    if (!funds) {
        return res.status(404).json({
            success: false,
            message: "Funds account not found",
        });
    }

    const position = await PositionsModel.findOne({ userId: req.userId, name });

    if (!position) {
        return res.status(404).json({
            message: "Stock not found"
        });
    }

    if (position.qty < qty) {
        return res.status(400).json({
            message: "Not enough quantity"
        });
    }

    position.qty -= Number(qty);
    position.price = Number(price);

    if (position.qty === 0) {
        await PositionsModel.deleteOne({ _id: position._id });
    } else {
        await position.save();
    }

    await OrdersModel.create({
        userId: req.userId,
        product: position.product,
        name,
        qty: Number(qty),
        price: Number(price),
        executedPrice: Number(price),
        mode: "SELL",
        status: "COMPLETED",
        orderType: "MARKET",
    });

    const realizedPnL = (Number(price) - position.avg) * Number(qty);

    await TradeModel.create({
        userId: req.userId,
        product: position.product,
        symbol: name,
        qty: Number(qty),
        sellPrice: Number(price),
        amount: Number(price) * Number(qty),
        realizedPnL,
        side: "SELL",
    });

    // Funds update after selling
    const releasedMargin = position.avg * Number(qty);
    funds.availableCash += totalAmount;
    funds.usedMargin -= releasedMargin;

    if (funds.usedMargin < 0) {
        funds.usedMargin = 0;
    }
    await funds.save();

    const holding = await HoldingsModel.findOne({ userId: req.userId, name });

    if (holding) {
        holding.qty -= Number(qty);
        holding.price = Number(price);
        if (holding.qty <= 0) {
            await HoldingsModel.deleteOne({ _id: holding._id });
        } else {
            await holding.save();
        }
    }

    res.json({
        success: true,
        message: "Sell Order Placed Successfully"
    });
});

module.exports = router;