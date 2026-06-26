const Resume = require("../models/Resume");
const mongoose = require("mongoose");

exports.uploadResume = async (req, res) => {
  try {
    const studentId = req.params.id;

    // ✅ Validate student ID
    if (!studentId || !mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    // ✅ Check if file is uploaded
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // ✅ Convert to ObjectId
    const objectId = new mongoose.Types.ObjectId(studentId);

    // ✅ Create file URL (accessible from frontend)
    const fileUrl = `http://localhost:5000/uploads/resumes/${req.file.filename}`;

    // ✅ Check if resume already exists
    let resume = await Resume.findOne({ studentId: objectId });

    if (resume) {
      // 🔁 Update existing resume
      resume.resumeFileUrl = fileUrl;
      await resume.save();
    } else {
      // 🆕 Create new resume
      resume = new Resume({
        studentId: objectId,
        resumeFileUrl: fileUrl
      });

      await resume.save();
    }

    // ✅ Success response
    res.status(200).json({
      message: "Resume uploaded successfully",
      resume
    });

  } catch (err) {
    console.error("Upload error:", err);

    res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }
};