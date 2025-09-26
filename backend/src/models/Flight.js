// src/models/Flight.js
const mongoose = require('mongoose');
const FlightSchema = new mongoose.Schema({
  flightNumber: { type: String, required: true },
  origin: String,
  destination: String,
  departureTime: Date,
  arrivalTime: Date,
  totalSeats: { type: Number, required: true },
  availableSeats: { type: Number, required: true },
  price: Number,
  class: { type: String, enum: ['economy','business','first'], default: 'economy' },
  metadata: Object // optional
});
module.exports = mongoose.model('Flight', FlightSchema);
