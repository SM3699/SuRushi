const User = require("../model/UsersModel");
const createSecretToken = require("../utils/SecretToken");
const bcrypt = require("bcrypt");
const { FundsModel } = require("../model/FundsModel");

module.exports.Signup = async (req, res, next) => {

  try {
    const { email, password, username, createdAt } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ message: "User already exists" });
    }
    const user = await User.create({ email, password, username, createdAt });
    await FundsModel.create({ userId: user._id, openingBalance: 100000, availableCash: 100000, usedMargin: 0, payIn: 0, payOut: 0, collateral: 0 });

    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
    });

    res.status(201).json({ message: "User signed in successfully", success: true, user });
    next();
  } catch (error) {
    console.error(error);
  }
};


// Login

module.exports.Login = async (req, res, next) => {debugger
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Incorrect email or password",
      });
    }

    const auth = await bcrypt.compare(password, user.password)
    if (!auth) {
      return res.status(401).json({
        success: false,
        message: "Incorrect email or password",
      });
    }
    const token = createSecretToken(user._id);

    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: false,
    });

    res.status(200).json({
      message: "User logged in successfully", success: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
    next()
  } catch (error) {
    console.error(error);
  }
}

module.exports.Logout = async (req, res) => {
  try {

    res.clearCookie("token", {
      httpOnly: false,
      sameSite: "lax",
      secure: false,
    });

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