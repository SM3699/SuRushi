require("dotenv").config();
const jwt = require("jsonwebtoken");
const User = require("../model/UsersModel");

module.exports.userVerification = (req, res) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.json({
      status: false,
      message: "Token not found"
    });
  }

  jwt.verify(token, process.env.JWT_SECRET, async (err, data) => {

    if (err) {
      return res.json({
        status: false,
        message: "Invalid token"
      });
    }

    const user = await User.findById(data.id);

    if (!user) {
      return res.json({
        status: false,
        message: "User not found"
      });
    }

    return res.json({
      status: true,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      }
    });
  });
};


module.exports.authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid Token",
    });
  }
};
