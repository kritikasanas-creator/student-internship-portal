const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      "mongodb+srv://kritikasanas_db_user:12345@cluster0.lyvico2.mongodb.net/internship"
    );
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    throw error; // to be caught in server.js
  }
};

module.exports = connectDB;