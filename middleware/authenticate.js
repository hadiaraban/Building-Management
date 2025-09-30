// middleware/authenticate.js
require("dotenv").config();
const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  // گرفتن توکن از هدر Authorization
  const authHeader = req.header("Authorization");
  if (!authHeader) {
    return res.status(401).json({ msg: "No token, authorization denied" });
  }

  // حذف "Bearer " از ابتدای توکن
  const token = authHeader.replace("Bearer ", "");

  try {
    // بررسی صحت توکن با کلید JWT_SECRET از فایل .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // اطلاعات کاربر را به درخواست اضافه می‌کنیم
    next(); // ادامه مسیر
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};
