// routes/reports.js
const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const db = require('../db');

// گزارش بدهی هر واحد در یک ساختمان
router.get('/unit-debts/:buildingId', authenticate, async (req, res) => {
  const buildingId = req.params.buildingId;

  try {
    const result = await db.query(
      `SELECT u.id AS unit_id, u.unit_number, u.owner_name,
              COALESCE(SUM(c.amount), 0) AS total_due,
              COALESCE(SUM(CASE WHEN c.paid THEN 0 ELSE c.amount END), 0) AS unpaid_amount
       FROM units u
       LEFT JOIN charges c ON u.id = c.unit_id
       WHERE u.building_id = $1
       GROUP BY u.id
       ORDER BY u.unit_number`,
      [buildingId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// گزارش هزینه های ساختمان
router.get('/building-expenses/:buildingId', authenticate, async (req, res) => {
  const buildingId = req.params.buildingId;

  try {
    const result = await db.query(
      `SELECT id, title, description, amount, due_date, paid
       FROM building_expenses
       WHERE building_id = $1
       ORDER BY due_date`,
      [buildingId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
