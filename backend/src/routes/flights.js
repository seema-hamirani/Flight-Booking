// src/routes/flights.js
const express = require('express');
const router = express.Router();

// Example: GET /api/flights/test
router.get('/test', (req, res) => {
  res.json({ msg: 'Flights route is working!' });
});

module.exports = router;
