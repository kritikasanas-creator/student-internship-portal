const Student = require("../models/Student");
const multer = require("multer");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

// ✅ Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// ===================== REGISTER =====================
exports.register = [
  upload.single("photo"), // ✅ Accept photo
  async (req, res) => {
    try {
      const studentData = {
        ...req.body,
        photo: req.file ? req.file.filename : null, // ✅ Save filename
      };

      const student = await Student.create(studentData);

      res.json({
        message: "Student registered successfully",
        user: student,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Registration failed" });
    }
  },
];

// =======================
// ✅ LOGIN
// =======================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await Student.findOne({ email });

    if (!student || student.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ✅ Save session
    req.session.user = { id: student._id, role: "student" };

    req.session.save(() => {
      res.json({
        message: "Login successful",
        role: "student",
        user: student,
      });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login error" });
  }
};

// =======================
// ✅ GET PROFILE
// =======================
exports.getProfile = async (req, res) => {
  try {
    console.log("SESSION:", req.session); // debug

    if (!req.session.user) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const student = await Student.findById(req.session.user.id).select(
      "-password"
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ user: student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching profile" });
  }
};

// =======================
// ✅ UPDATE PROFILE
// =======================
exports.updateProfile = [
  upload.single("photo"), // must match frontend input name
  async (req, res) => {
    try {
      if (!req.session.user) {
        return res.status(401).json({ message: "Not logged in" });
      }

      // Allowed fields to update
      const allowedFields = ["name", "email", "phone", "course", "skills", "additionalInfo"];
      const updateData = {};

      // Copy only allowed fields from req.body
      allowedFields.forEach((field) => {
        if (req.body[field] !== undefined) {
          updateData[field] = req.body[field];
        }
      });

      // Handle photo upload
      if (req.file) {
        updateData.photo = req.file.filename;
      }

      // Update in DB
      const student = await Student.findByIdAndUpdate(
        req.session.user.id,
        updateData,
        { new: true }
      ).select("-password"); // do not return password

      res.json({
        message: "Profile updated successfully",
        user: student,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Update failed" });
    }
  },
];
// ✅ Upload or Update Resume
exports.uploadResume = async (req, res) => {
  try {
    const studentId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const fileUrl = `http://localhost:5000/uploads/resumes/${req.file.filename}`;

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // ✅ Delete old resume file (optional but good)
    if (student.resume) {
      const oldPath = student.resume.replace("http://localhost:5000/", "");
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    // ✅ Update resume
    student.resume = fileUrl;
    await student.save();

    res.json({
      message: "Resume uploaded/updated successfully",
      resume: student.resume
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Delete Resume
exports.deleteResume = async (req, res) => {
  try {
    const studentId = req.params.id;

    const student = await Student.findById(studentId);
    if (!student || !student.resume) {
      return res.status(404).json({ message: "No resume found" });
    }

    // delete file from folder
    const filePath = student.resume.replace("http://localhost:5000/", "");
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // remove from DB
    student.resume = "";
    await student.save();

    res.json({ message: "Resume deleted successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// =======================
// ✅ LOGOUT
// =======================
exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid"); // clear session cookie
    res.json({ message: "Logged out successfully" });
  });
};