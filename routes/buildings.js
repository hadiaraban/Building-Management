const express = require("express");
const router = express.Router();
const pool = require("../db"); // اتصال به دیتابیس
const authenticate = require("../middleware/authenticate"); // میدل‌ور JWT

// 🟢 ثبت ساختمان جدید
router.post("/", authenticate, async (req, res) => {
  try {
    const { name, address, num_floors, num_units } = req.body;

    if (!name || !address || !num_floors || !num_units) {
      return res.status(400).json({ error: "لطفاً همه فیلدها را پر کنید." });
    }

    const result = await pool.query(
      `INSERT INTO buildings (name, address, num_floors, num_units) 
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, address, num_floors, num_units]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "خطا در ایجاد ساختمان" });
  }
});

// 🟢 دریافت لیست ساختمان‌ها
router.get("/", authenticate, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM buildings ORDER BY building_id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "خطا در دریافت لیست ساختمان‌ها" });
  }
});

module.exports = router;
