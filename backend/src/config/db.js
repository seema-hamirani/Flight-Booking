const mongoose = require('mongoose');

const connectDB = async () => {
  // Use MONGO_URI from .env, fallback to localhost
  const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/flightBookingDB';

  try {
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected using mongoose');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
