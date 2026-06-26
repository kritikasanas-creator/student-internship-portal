const mongoose = require("mongoose");

const offerSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
  internshipId: { type: mongoose.Schema.Types.ObjectId, ref: "Internship", required: true },
  offerFileUrl: { type: String, required: true }, // path relative to server root
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("OfferLetter", offerSchema);