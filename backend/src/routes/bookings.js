// src/routes/bookings.js
const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');
const Booking = require('../models/Booking');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, async (req,res) => {
  const { flightId, passengers } = req.body;
  const seats = passengers.length;
  // Atomic decrement if enough seats
  const flight = await Flight.findOneAndUpdate(
    { _id: flightId, availableSeats: { $gte: seats } },
    { $inc: { availableSeats: -seats } },
    { new: true }
  );
  if(!flight) return res.status(400).json({ msg: 'Not enough seats' });

  const booking = new Booking({
    user: req.user.id,
    flight: flightId,
    passengers,
    seatsBooked: seats,
    totalAmount: seats * flight.price
  });
  await booking.save();

  // send confirmation email (optional)
  res.json({ booking });
});
module.exports = router; 