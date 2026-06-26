const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  course: String,
  skills: String,
  photo: String,

  // ✅ ADD THIS
  resume: {
    type: String,
    default: ""
  }
});

module.exports = mongoose.model("Student", studentSchema);