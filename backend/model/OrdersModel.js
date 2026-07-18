const { model } = require("mongoose");
const { OrdersSchema } = require("../schemas/OrdersShema");

const OrdersModel = new model("order", OrdersSchema);

module.exports = { OrdersModel };