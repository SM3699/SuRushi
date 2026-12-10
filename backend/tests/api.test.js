process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test-jwt-secret-key-for-supertest";

const request = require("supertest");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const app = require("../index");
const User = require("../model/UsersModel");
const { FundsModel } = require("../model/FundsModel");
const { HoldingsModel } = require("../model/HoldingsModel");
const { PositionsModel } = require("../model/PositionsModel");
const { OrdersModel } = require("../model/OrdersModel");
const { TradeModel } = require("../model/TradeModel");
const marketDataService = require("../services/marketDataService");
const createSecretToken = require("../utils/SecretToken");

describe("SuRushi Paper Trading API", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
  });

  test("GET /health returns service status", async () => {
    const res = await request(app).get("/health");
    expect([200, 503]).toContain(res.statusCode);
    expect(res.body.service).toBe("surushi-api");
  });

  test("POST /api/auth/signup validates input, creates user without leaking password", async () => {
    jest.spyOn(User, "findOne").mockResolvedValue(null);
    jest.spyOn(User, "create").mockResolvedValue({
      _id: "507f1f77bcf86cd799439011",
      username: "Alice",
      email: "alice@example.com",
      password: "$2b$12$hashedpassword",
    });
    jest.spyOn(FundsModel, "create").mockResolvedValue({});

    const res = await request(app).post("/api/auth/signup").send({
      username: "Alice",
      email: "alice@example.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeTruthy();
    expect(res.body.user).toEqual({
      id: "507f1f77bcf86cd799439011",
      username: "Alice",
      email: "alice@example.com",
    });
    expect(res.body.user.password).toBeUndefined();
  });

  test("POST /api/auth/signup returns 409 for duplicate email", async () => {
    jest.spyOn(User, "findOne").mockResolvedValue({ _id: "123" });

    const res = await request(app).post("/api/auth/signup").send({
      username: "Alice",
      email: "alice@example.com",
      password: "password123",
    });

    expect(res.statusCode).toBe(409);
    expect(res.body.success).toBe(false);
  });

  test("POST /api/auth/login rejects NoSQL operator injection objects", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: { $ne: "" },
      password: "password123",
    });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  test("Protected routes reject requests without token and accept Bearer JWT", async () => {
    const unauth = await request(app).get("/api/funds");
    expect(unauth.statusCode).toBe(401);

    const token = createSecretToken("507f1f77bcf86cd799439011");
    jest.spyOn(FundsModel, "findOne").mockResolvedValue({
      userId: "507f1f77bcf86cd799439011",
      availableCash: 100000,
      usedMargin: 0,
      openingBalance: 100000,
    });

    const authed = await request(app)
      .get("/api/funds")
      .set("Authorization", `Bearer ${token}`);

    expect(authed.statusCode).toBe(200);
    expect(authed.body.availableCash).toBe(100000);
  });

  test("POST /api/positions/buyStock rejects negative and fractional quantities", async () => {
    const token = createSecretToken("507f1f77bcf86cd799439011");

    const negRes = await request(app)
      .post("/api/positions/buyStock")
      .set("Authorization", `Bearer ${token}`)
      .send({ symbol: "RELIANCE", qty: -5, price: 1 });
    expect(negRes.statusCode).toBe(400);

    const floatRes = await request(app)
      .post("/api/positions/buyStock")
      .set("Authorization", `Bearer ${token}`)
      .send({ symbol: "RELIANCE", qty: 1.5 });
    expect(floatRes.statusCode).toBe(400);
  });

  test("POST /api/positions/buyStock ignores tampered client price and executes at server quote", async () => {
    const token = createSecretToken("507f1f77bcf86cd799439011");
    const mockSession = {
      withTransaction: async (fn) => fn(),
      endSession: async () => {},
    };
    jest.spyOn(mongoose, "startSession").mockResolvedValue(mockSession);

    jest.spyOn(marketDataService, "getQuoteByIdentifier").mockResolvedValue({
      symbol: "RELIANCE",
      name: "Reliance Industries Ltd",
      price: 1200,
      percent: "+1.00%",
      isDown: false,
    });

    const mockFunds = {
      userId: "507f1f77bcf86cd799439011",
      availableCash: 97600,
      usedMargin: 2400,
      save: jest.fn().mockResolvedValue(true),
    };
    jest.spyOn(FundsModel, "findOneAndUpdate").mockResolvedValue(mockFunds);
    jest.spyOn(PositionsModel, "findOne").mockResolvedValue(null);
    jest.spyOn(PositionsModel, "create").mockResolvedValue([{ symbol: "RELIANCE", qty: 2, avg: 1200 }]);
    jest.spyOn(HoldingsModel, "findOne").mockResolvedValue(null);
    jest.spyOn(HoldingsModel, "create").mockResolvedValue([{}]);
    jest.spyOn(OrdersModel, "create").mockResolvedValue([
      { symbol: "RELIANCE", name: "RELIANCE", qty: 2, price: 1200, mode: "BUY" },
    ]);
    jest.spyOn(TradeModel, "create").mockResolvedValue([{}]);

    const res = await request(app)
      .post("/api/positions/buyStock")
      .set("Authorization", `Bearer ${token}`)
      .send({ symbol: "RELIANCE", qty: 2, price: 0.01 });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.order.price).toBe(1200);
    expect(FundsModel.findOneAndUpdate).toHaveBeenCalledWith(
      { userId: "507f1f77bcf86cd799439011", availableCash: { $gte: 2400 } },
      expect.any(Object),
      expect.any(Object)
    );
  });

  test("POST /api/positions/buyStock returns 400 when funds are insufficient", async () => {
    const token = createSecretToken("507f1f77bcf86cd799439011");
    const mockSession = {
      withTransaction: async (fn) => fn(),
      endSession: async () => {},
    };
    jest.spyOn(mongoose, "startSession").mockResolvedValue(mockSession);
    jest.spyOn(marketDataService, "getQuoteByIdentifier").mockResolvedValue({
      symbol: "MARUTI",
      name: "Maruti Suzuki India Ltd",
      price: 12000,
      percent: "+0.50%",
      isDown: false,
    });
    jest.spyOn(FundsModel, "findOneAndUpdate").mockResolvedValue(null);
    jest.spyOn(FundsModel, "findOne").mockResolvedValue({ availableCash: 5000 });

    const res = await request(app)
      .post("/api/positions/buyStock")
      .set("Authorization", `Bearer ${token}`)
      .send({ symbol: "MARUTI", qty: 1 });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/Insufficient funds/i);
  });

  test("POST /api/positions/sellStock computes weighted realizedPnL and releases margin", async () => {
    const token = createSecretToken("507f1f77bcf86cd799439011");
    const mockSession = {
      withTransaction: async (fn) => fn(),
      endSession: async () => {},
    };
    jest.spyOn(mongoose, "startSession").mockResolvedValue(mockSession);
    jest.spyOn(marketDataService, "getQuoteByIdentifier").mockResolvedValue({
      symbol: "TCS",
      name: "Tata Consultancy Services Ltd",
      price: 3000,
      percent: "+2.00%",
      isDown: false,
    });

    jest.spyOn(PositionsModel, "findOneAndUpdate").mockResolvedValue({
      _id: "pos1",
      symbol: "TCS",
      product: "CNC",
      qty: 3,
      avg: 2500,
    });
    const mockHolding = {
      _id: "hold1",
      qty: 3,
      price: 2500,
      save: jest.fn().mockResolvedValue(true),
    };
    jest.spyOn(HoldingsModel, "findOne").mockResolvedValue(mockHolding);

    const mockFunds = {
      availableCash: 92500,
      usedMargin: 7500,
      save: jest.fn().mockResolvedValue(true),
    };
    jest.spyOn(FundsModel, "findOne").mockResolvedValue(mockFunds);
    jest.spyOn(OrdersModel, "create").mockResolvedValue([{ qty: 2, name: "TCS" }]);
    jest.spyOn(TradeModel, "create").mockResolvedValue([{}]);

    const res = await request(app)
      .post("/api/positions/sellStock")
      .set("Authorization", `Bearer ${token}`)
      .send({ symbol: "TCS", qty: 2 });

    expect(res.statusCode).toBe(200);
    expect(res.body.realizedPnL).toBe(1000); // (3000 - 2500) * 2
    expect(mockFunds.availableCash).toBe(98500); // 92500 + 6000
    expect(mockFunds.usedMargin).toBe(2500); // 7500 - (2500 * 2)
  });

  test("POST /api/funds/withdraw rejects insufficient balance and invalid numbers", async () => {
    const token = createSecretToken("507f1f77bcf86cd799439011");

    const invalidRes = await request(app)
      .post("/api/funds/withdraw")
      .set("Authorization", `Bearer ${token}`)
      .send({ amount: -100 });
    expect(invalidRes.statusCode).toBe(400);

    jest.spyOn(FundsModel, "findOne").mockResolvedValue({ availableCash: 500 });
    jest.spyOn(FundsModel, "findOneAndUpdate").mockResolvedValue(null);

    const lowRes = await request(app)
      .post("/api/funds/withdraw")
      .set("Authorization", `Bearer ${token}`)
      .send({ amount: 1000 });
    expect(lowRes.statusCode).toBe(400);
    expect(lowRes.body.message).toMatch(/Insufficient balance/i);
  });
});
