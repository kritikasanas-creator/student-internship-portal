const Company = require("../models/Company");
const Internship = require("../models/Internship");
const Application = require("../models/Application");
const multer = require("multer");
const path = require("path");

// =======================
// ✅ MULTER CONFIG
// =======================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix =
      Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// =======================
// ✅ REGISTER
// =======================
exports.register = [
  upload.single("logo"),
  async (req, res) => {
    try {
      const companyData = {
        ...req.body,
        logo: req.file ? req.file.filename : null,
      };

      const company = await Company.create(companyData);

      res.json({
        message: "Company registered successfully",
        user: company,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Registration failed" });
    }
  },
];

// =======================
// ✅ LOGIN (FIXED)
// =======================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });

    if (!company || company.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ✅ Save session
    req.session.user = {
      id: company._id,
      role: "company",
    };

    // ✅ IMPORTANT: force session save
    req.session.save(() => {
      res.json({
        message: "Login successful",
        role: "company",
        user: company,
      });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login error" });
  }
};

// =======================
// ✅ GET PROFILE (FIXED)
// =======================
exports.getProfile = async (req, res) => {
  try {
    // 🔍 DEBUG (you can remove later)
    console.log("SESSION:", req.session);

    if (!req.session.user) {
      return res.status(401).json({ message: "Not logged in" });
    }

    const company = await Company.findById(req.session.user.id)
      .select("-password"); // ✅ hide password

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    res.json({ user: company }); // ✅ IMPORTANT
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching profile" });
  }
};

// =======================
// ✅ UPDATE PROFILE
// =======================
exports.updateProfile = [
  upload.single("logo"),
  async (req, res) => {
    try {
      if (!req.session.user) {
        return res.status(401).json({ message: "Not logged in" });
      }

      const updateData = { ...req.body };

      if (req.file) {
        updateData.logo = req.file.filename;
      }

      const company = await Company.findByIdAndUpdate(
        req.session.user.id,
        updateData,
        { new: true }
      ).select("-password");

      res.json({
        message: "Profile updated successfully",
        user: company,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Update failed" });
    }
  },
];

// =======================
// ✅ LOGOUT (IMPROVED)
// =======================
exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid"); // ✅ clear session cookie
    res.json({ message: "Logged out successfully" });
  });
};


exports.getDashboardStats = async (req, res) => {
  try {
    const companyId = req.session.user?.id;

    if (!companyId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Total internships posted
    const internshipsCount = await Internship.countDocuments({ companyId });

    // All applications for this company
    const internships = await Internship.find({ companyId });
    const internshipIds = internships.map(i => i._id);

    const applications = await Application.find({
      internshipId: { $in: internshipIds }
    });

    const applicantsCount = applications.length;

    const selectedCount = applications.filter(
      (a) => a.status === "Selected"
    ).length;

    res.json({
      internships: internshipsCount,
      applicants: applicantsCount,
      selected: selectedCount
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};