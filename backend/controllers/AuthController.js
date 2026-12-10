const crypto = require("crypto");
const bcrypt = require("bcrypt");
const User = require("../model/UsersModel");
const createSecretToken = require("../utils/SecretToken");
const { FundsModel } = require("../model/FundsModel");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: 3 * 24 * 60 * 60 * 1000,
    path: "/",
  };
};

const sanitizeUser = (user) => ({
  id: user._id,
  username: user.username,
  email: user.email,
});

module.exports.Signup = async (req, res, next) => {
  try {
    const { email, password, username } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof username !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Username, email, and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const trimmedUsername = username.trim();

    if (trimmedUsername.length < 2 || trimmedUsername.length > 50) {
      return res.status(400).json({
        success: false,
        message: "Username must be between 2 and 50 characters",
      });
    }

    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    const user = await User.create({
      email: normalizedEmail,
      password,
      username: trimmedUsername,
    });

    await FundsModel.create({
      userId: user._id,
      openingBalance: 100000,
      availableCash: 100000,
      usedMargin: 0,
      payIn: 0,
      payOut: 0,
      collateral: 0,
    });

    const token = createSecretToken(user._id);
    res.cookie("token", token, getCookieOptions());

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    return next(error);
  }
};

module.exports.Login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    const user = await User.findOne({ email: normalizedEmail }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Incorrect email or password",
      });
    }

    const auth = await bcrypt.compare(password, user.password);
    if (!auth) {
      return res.status(401).json({
        success: false,
        message: "Incorrect email or password",
      });
    }

    const token = createSecretToken(user._id);
    res.cookie("token", token, getCookieOptions());

    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    return next(error);
  }
};

module.exports.DemoLogin = async (req, res, next) => {
  try {
    const demoEmail = "demo@surushi.trade";
    let user = await User.findOne({ email: demoEmail });

    if (!user) {
      const randomSecret =
        process.env.DEMO_USER_PASSWORD || crypto.randomBytes(24).toString("hex");
      user = await User.create({
        email: demoEmail,
        username: "Demo Trader",
        password: randomSecret,
      });
    }

    const existingFunds = await FundsModel.findOne({ userId: user._id });
    if (!existingFunds) {
      await FundsModel.create({
        userId: user._id,
        openingBalance: 100000,
        availableCash: 100000,
        usedMargin: 0,
        payIn: 0,
        payOut: 0,
        collateral: 0,
      });
    }

    const token = createSecretToken(user._id);
    res.cookie("token", token, getCookieOptions());

    return res.status(200).json({
      success: true,
      message: "Signed in to demo trading account",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    return next(error);
  }
};

module.exports.Logout = async (req, res) => {
  try {
    const { maxAge, ...clearOptions } = getCookieOptions();
    res.clearCookie("token", clearOptions);

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Logout failed",
    });
  }
};
