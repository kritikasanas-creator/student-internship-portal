const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  },
  resumeFileUrl: String
});

module.exports = mongoose.model("Resume", resumeSchema);