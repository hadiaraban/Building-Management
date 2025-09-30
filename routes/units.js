// routes/units.js
const express = require('express');
const router = require('express').Router({ mergeParams: true });
const authenticate = require('../middleware/authenticate');
const db = require('../db');

// اضافه کردن واحد جدید
router.post('/', authenticate, async (req, res) => {
  const { building_id, unit_number, owner_name, tenant_name, area } = req.body;
  try {
    const result = await db.query(
      `INSERT INTO units (building_id, unit_number, owner_name, tenant_name, area)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [building_id, unit_number, owner_name, tenant_name, area]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// گرفتن همه واحدهای یک ساختمان
router.get('/', authenticate, async (req, res) => {
  const buildingId = req.params.buildingId;
  try {
    const result = await db.query(
      'SELECT * FROM units WHERE building_id = $1 ORDER BY unit_number',
      [buildingId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// ویرایش واحد
router.put('/:id', authenticate, async (req, res) => {
  const id = req.params.id;
  const { unit_number, owner_name, tenant_name, area } = req.body;
  try {
    const result = await db.query(
      `UPDATE units
       SET unit_number = $1, owner_name = $2, tenant_name = $3, area = $4
       WHERE id = $5 RETURNING *`,
      [unit_number, owner_name, tenant_name, area, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Unit not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// حذف واحد
router.delete('/:id', authenticate, async (req, res) => {
  const id = req.params.id;
  try {
    const result = await db.query(
      'DELETE FROM units WHERE id = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Unit not found' });
    }
    res.json({ message: 'Unit deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
