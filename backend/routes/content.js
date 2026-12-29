const express = require('express');
const router = express.Router();
const pool = require('../db');
const { protect, isAdmin } = require('../middleware/auth');

router.get('/fees', async (req, res) => {
  const r = await pool.query(`SELECT * FROM site_content WHERE key='fees'`);
  res.json(r.rows[0]?.content || {});
});

router.put('/fees', protect, isAdmin, async (req, res) => {
  const r = await pool.query(
    `INSERT INTO site_content (key, title, content, updated_at)
     VALUES ('fees','School Fees',$1,NOW())
     ON CONFLICT (key) DO UPDATE SET content=$1, updated_at=NOW()
     RETURNING *`,
    [JSON.stringify(req.body)]
  );
  res.json(r.rows[0].content);
});

module.exports = router;
