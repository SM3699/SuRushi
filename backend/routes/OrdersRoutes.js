const express = require("express");
const router = express.Router();

const { OrdersModel } = require("../model/OrdersModel");
const { authMiddleware } = require("../middleware/AuthMiddleware");

router.get("/allOrders", authMiddleware, async (req, res) => {

    try {

        const orders = await OrdersModel.find({
            userId: req.userId,
        }).sort({ createdAt: -1 });

        res.json(orders);

    } catch (err) {

        res.status(500).json({
            message: err.message,
        });

    }

});

module.exports = router;