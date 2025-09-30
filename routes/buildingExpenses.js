// routes/buildingExpenses.js
const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const db = require('../db');

// اضافه کردن هزینه جدید ساختمان
router.post('/', authenticate, async (req, res) => {
  const { building_id, title, description, amount, due_date } = req.body;
  try {
    const result = await db.query(
      `INSERT INTO building_expenses (building_id, title, description, amount, due_date)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [building_id, title, description, amount, due_date]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// گرفتن همه هزینه‌های یک ساختمان
router.get('/:buildingId', authenticate, async (req, res) => {
  const buildingId = req.params.buildingId;
  try {
    const result = await db.query(
      'SELECT * FROM building_expenses WHERE building_id = $1 ORDER BY due_date',
      [buildingId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// ویرایش هزینه
router.put('/:id', authenticate, async (req, res) => {
  const id = req.params.id;
  const { title, description, amount, due_date, paid } = req.body;
  try {
    const result = await db.query(
      `UPDATE building_expenses
       SET title = $1, description = $2, amount = $3, due_date = $4, paid = $5
       WHERE id = $6 RETURNING *`,
      [title, description, amount, due_date, paid, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// حذف هزینه
router.delete('/:id', authenticate, async (req, res) => {
  const id = req.params.id;
  try {
    const result = await db.query(
      'DELETE FROM building_expenses WHERE id = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    res.json({ message: 'Expense deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
