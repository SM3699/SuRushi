require("dotenv").config();
const jwt = require("jsonwebtoken");
const User = require("../model/UsersModel");

/**
 * Extracts JWT from either HttpOnly cookie or Authorization Bearer header.
 * Supporting Bearer fallback ensures split-origin deployments continue working
 * even when browsers block third-party cookies across subdomains.
 */
const extractToken = (req) => {
  if (req.cookies?.token) {
    return req.cookies.token;
  }
  const authHeader = req.headers?.authorization;
  if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  return null;
};

module.exports.extractToken = extractToken;

module.exports.userVerification = async (req, res) => {
  try {
    const token = extractToken(req);
    if (!token) {
      return res.json({
        status: false,
        message: "Token not found",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        status: false,
        message: "Server authentication configuration error",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("_id username email");

    if (!user) {
      return res.json({
        status: false,
        message: "User not found",
      });
    }

    return res.json({
      status: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    return res.json({
      status: false,
      message: "Invalid token",
    });
  }
};

module.exports.authMiddleware = (req, res, next) => {
  try {
    const token = extractToken(req);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        success: false,
        message: "Server authentication configuration error",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};
