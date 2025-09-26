// src/routes/users.js
const express = require('express');
const router = express.Router();

// Example route: GET /api/users/test
router.get('/test', (req, res) => {
  res.json({ msg: 'Users route is working!' });
});

module.exports = router;
