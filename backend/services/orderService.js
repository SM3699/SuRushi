const mongoose = require("mongoose");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { FundsModel } = require("../model/FundsModel");
const { TradeModel } = require("../model/TradeModel");
const marketDataService = require("./marketDataService");
const { round2 } = marketDataService;

class AppError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
}

const MAX_ORDER_QTY = 100000;

const validateAndResolveOrder = async ({ name, symbol, qty, product }) => {
  const identifier = typeof symbol === "string" && symbol.trim() ? symbol : name;
  if (typeof identifier !== "string" || !identifier.trim()) {
    throw new AppError(400, "Instrument symbol or name is required");
  }

  const parsedQty = Number(qty);
  if (!Number.isInteger(parsedQty) || parsedQty <= 0 || parsedQty > MAX_ORDER_QTY) {
    throw new AppError(
      400,
      `Quantity must be a positive whole number between 1 and ${MAX_ORDER_QTY}`
    );
  }

  const quote = await marketDataService.getQuoteByIdentifier(identifier);
  if (!quote) {
    throw new AppError(400, `Unsupported instrument: ${identifier}`);
  }

  const safeProduct = product === "MIS" ? "MIS" : "CNC";
  return {
    quote,
    parsedQty,
    safeProduct,
    unitPrice: round2(quote.price),
  };
};

const buildInstrumentMatchQuery = (userId, quote) => ({
  userId,
  $or: [
    { symbol: quote.symbol },
    { name: quote.symbol },
    { name: quote.name },
  ],
});

/**
 * Executes a callback inside a MongoDB transaction when supported (replica set / Atlas).
 * Falls back cleanly to atomic conditional updates if running against standalone MongoDB.
 */
const runWithOptionalTransaction = async (work) => {
  const session = await mongoose.startSession();
  try {
    let result;
    await session.withTransaction(async () => {
      result = await work(session);
    });
    return result;
  } catch (err) {
    const msg = String(err?.message || "");
    const isStandaloneNoTx =
      err?.code === 20 ||
      msg.includes("Transaction numbers are only allowed on a replica set") ||
      msg.includes("transactions are not supported");

    if (isStandaloneNoTx) {
      return work(null);
    }
    throw err;
  } finally {
    await session.endSession();
  }
};

const sessionOpts = (session) => (session ? { session } : {});

const executeBuyOrder = async ({ userId, name, symbol, qty, product }) => {
  const { quote, parsedQty, safeProduct, unitPrice } = await validateAndResolveOrder({
    name,
    symbol,
    qty,
    product,
  });

  const totalAmount = round2(parsedQty * unitPrice);

  return runWithOptionalTransaction(async (session) => {
    const opts = sessionOpts(session);

    // Atomic conditional debit prevents race-condition negative balances
    const updatedFunds = await FundsModel.findOneAndUpdate(
      { userId, availableCash: { $gte: totalAmount } },
      {
        $inc: {
          availableCash: -totalAmount,
          usedMargin: totalAmount,
        },
      },
      { new: true, ...opts }
    );

    if (!updatedFunds) {
      const existingFunds = await FundsModel.findOne({ userId }, null, opts);
      if (!existingFunds) {
        throw new AppError(404, "Funds account not found");
      }
      throw new AppError(
        400,
        `Insufficient funds. Required ₹${totalAmount.toFixed(2)}, available ₹${existingFunds.availableCash.toFixed(2)}`
      );
    }

    // Round values cleanly to avoid floating-point residue
    updatedFunds.availableCash = round2(updatedFunds.availableCash);
    updatedFunds.usedMargin = round2(updatedFunds.usedMargin);
    await updatedFunds.save(opts);

    const matchQuery = buildInstrumentMatchQuery(userId, quote);

    let position = await PositionsModel.findOne(matchQuery, null, opts);
    if (position) {
      const newQty = position.qty + parsedQty;
      position.avg = round2(((position.avg * position.qty) + (unitPrice * parsedQty)) / newQty);
      position.qty = newQty;
      position.price = unitPrice;
      position.symbol = quote.symbol;
      position.name = quote.symbol;
      position.day = quote.percent;
      position.isLoss = quote.isDown;
      await position.save(opts);
    } else {
      const created = await PositionsModel.create(
        [
          {
            userId,
            product: safeProduct,
            symbol: quote.symbol,
            name: quote.symbol,
            qty: parsedQty,
            avg: unitPrice,
            price: unitPrice,
            net: "0.00%",
            day: quote.percent,
            isLoss: quote.isDown,
          },
        ],
        opts
      );
      position = created[0];
    }

    let holding = await HoldingsModel.findOne(matchQuery, null, opts);
    if (holding) {
      const newQty = holding.qty + parsedQty;
      holding.avg = round2(((holding.avg * holding.qty) + (unitPrice * parsedQty)) / newQty);
      holding.qty = newQty;
      holding.price = unitPrice;
      holding.symbol = quote.symbol;
      holding.name = quote.symbol;
      holding.day = quote.percent;
      await holding.save(opts);
    } else {
      await HoldingsModel.create(
        [
          {
            userId,
            symbol: quote.symbol,
            name: quote.symbol,
            qty: parsedQty,
            avg: unitPrice,
            price: unitPrice,
            net: "0.00%",
            day: quote.percent,
          },
        ],
        opts
      );
    }

    const [order] = await OrdersModel.create(
      [
        {
          userId,
          product: safeProduct,
          symbol: quote.symbol,
          name: quote.symbol,
          qty: parsedQty,
          price: unitPrice,
          executedPrice: unitPrice,
          mode: "BUY",
          status: "COMPLETED",
          orderType: "MARKET",
        },
      ],
      opts
    );

    const [trade] = await TradeModel.create(
      [
        {
          userId,
          product: safeProduct,
          symbol: quote.symbol,
          qty: parsedQty,
          buyPrice: unitPrice,
          amount: totalAmount,
          side: "BUY",
        },
      ],
      opts
    );

    return {
      order,
      trade,
      position,
      funds: updatedFunds,
      executedPrice: unitPrice,
      totalAmount,
    };
  });
};

const executeSellOrder = async ({ userId, name, symbol, qty, product }) => {
  const { quote, parsedQty } = await validateAndResolveOrder({
    name,
    symbol,
    qty,
    product,
  });

  const unitPrice = round2(quote.price);
  const totalAmount = round2(parsedQty * unitPrice);

  return runWithOptionalTransaction(async (session) => {
    const opts = sessionOpts(session);
    const matchQuery = buildInstrumentMatchQuery(userId, quote);

    // Atomic conditional quantity decrement prevents concurrent double-selling
    const positionBeforeUpdate = await PositionsModel.findOneAndUpdate(
      { ...matchQuery, qty: { $gte: parsedQty } },
      {
        $inc: { qty: -parsedQty },
        $set: {
          price: unitPrice,
          symbol: quote.symbol,
          name: quote.symbol,
          day: quote.percent,
          isLoss: quote.isDown,
        },
      },
      { new: false, ...opts }
    );

    if (!positionBeforeUpdate) {
      const existing = await PositionsModel.findOne(matchQuery, null, opts);
      if (!existing) {
        throw new AppError(404, `No open position found for ${quote.symbol}`);
      }
      throw new AppError(
        400,
        `Insufficient quantity. Requested ${parsedQty}, held ${existing.qty}`
      );
    }

    const avgCost = Number(positionBeforeUpdate.avg);
    const remainingQty = positionBeforeUpdate.qty - parsedQty;
    if (remainingQty <= 0) {
      await PositionsModel.deleteOne({ _id: positionBeforeUpdate._id }, opts);
    }

    const holding = await HoldingsModel.findOne(matchQuery, null, opts);
    if (holding) {
      holding.qty -= parsedQty;
      holding.price = unitPrice;
      holding.symbol = quote.symbol;
      holding.name = quote.symbol;
      if (holding.qty <= 0) {
        await HoldingsModel.deleteOne({ _id: holding._id }, opts);
      } else {
        await holding.save(opts);
      }
    }

    const funds = await FundsModel.findOne({ userId }, null, opts);
    if (!funds) {
      throw new AppError(404, "Funds account not found");
    }

    const releasedMargin = round2(avgCost * parsedQty);
    funds.availableCash = round2(funds.availableCash + totalAmount);
    funds.usedMargin = Math.max(0, round2(funds.usedMargin - releasedMargin));
    await funds.save(opts);

    const realizedPnL = round2((unitPrice - avgCost) * parsedQty);

    const [order] = await OrdersModel.create(
      [
        {
          userId,
          product: positionBeforeUpdate.product || "CNC",
          symbol: quote.symbol,
          name: quote.symbol,
          qty: parsedQty,
          price: unitPrice,
          executedPrice: unitPrice,
          mode: "SELL",
          status: "COMPLETED",
          orderType: "MARKET",
        },
      ],
      opts
    );

    const [trade] = await TradeModel.create(
      [
        {
          userId,
          product: positionBeforeUpdate.product || "CNC",
          symbol: quote.symbol,
          qty: parsedQty,
          sellPrice: unitPrice,
          amount: totalAmount,
          realizedPnL,
          side: "SELL",
        },
      ],
      opts
    );

    return {
      order,
      trade,
      funds,
      realizedPnL,
      executedPrice: unitPrice,
      totalAmount,
    };
  });
};

module.exports = {
  AppError,
  executeBuyOrder,
  executeSellOrder,
  validateAndResolveOrder,
};
