const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  companyName: String,
  email: String,
  password: String,
  website: String,
  location: String,
  description: String,
  logo: String
});

module.exports = mongoose.model("Company", companySchema);