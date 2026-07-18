// const mongoose = require("mongoose");

// const OrdersSchema = new mongoose.Schema({
//     userId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User",
//         required: true,
//     },

//     product: {
//         type: String,
//         default: "CNC",
//     },

//     name: {
//         type: String,
//         required: true,
//     },

//     qty: {
//         type: Number,
//         required: true,
//     },

//     price: {
//         type: Number,
//         required: true,
//     },

//     mode: {
//         type: String,
//         enum: ["BUY", "SELL"],
//         required: true,
//     },

//     status: {
//         type: String,
//         default: "COMPLETE",
//     },

//     createdAt: {
//         type: Date,
//         default: Date.now,
//     },
// });

// module.exports = { OrdersSchema };

const mongoose = require("mongoose");

const OrdersSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    product: {
        type: String,
        default: "CNC",
    },

    name: {
        type: String,
        required: true,
    },

    qty: {
        type: Number,
        required: true,
    },

    price: {
        type: Number,
        required: true,
    },

    mode: {
        type: String,
        enum: ["BUY", "SELL"],
        required: true,
    },

    status: {
        type: String,
        enum: ["PENDING", "COMPLETED", "CANCELLED"],
        default: "COMPLETED",
    },

    orderType: {
        type: String,
        enum: ["MARKET", "LIMIT"],
        default: "MARKET",
    },

    executedPrice: {
        type: Number,
    },

    createdAt: {
        type: Date,
        default: Date.now,
    }

});

module.exports = { OrdersSchema };