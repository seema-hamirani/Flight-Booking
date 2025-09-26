// src/server.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const app = express();

connectDB();
app.use(express.json());
app.use(require('cors')());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/flights', require('./routes/flights'));
app.use('/api/bookings', require('./routes/bookings'));

// error handler
app.use(require('./middleware/errorHandler'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running ${PORT}`));
