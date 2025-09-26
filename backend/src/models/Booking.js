// src/models/Booking.js
const mongoose = require('mongoose');
const BookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  flight: { type: mongoose.Schema.Types.ObjectId, ref: 'Flight', required: true },
  passengers: [{ name: String, age: Number, passport: String }],
  seatsBooked: Number,
  totalAmount: Number,
  status: { type: String, enum: ['confirmed','cancelled','pending'], default: 'confirmed' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Booking', BookingSchema);
