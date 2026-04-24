const path = require('path');
require("dotenv").config({ path: path.resolve(__dirname, '.env') });

const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error('Error: MONGO_URI not found in back-end/.env file.');
    console.error('Please create a .env file in the back-end folder with:');
    console.error('  MONGO_URI=mongodb://127.0.0.1:27017/bookmyshow');
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  try {
    await mongoose.connect(uri);
    console.log('Connected to Database at', uri);
  } catch (error) {
    console.error('Database connection error:', error.message);
    throw error;
  }
};

module.exports = connectDB;
