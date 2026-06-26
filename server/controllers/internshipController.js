const Internship = require("../models/Internship");
const Application = require("../models/Application"); // ✅ added

// =========================
// ✅ CREATE INTERNSHIP
// =========================
exports.createInternship = async (req, res) => {
  try {
    if (!req.session.user || req.session.user.role !== "company") {
      return res.status(401).json({ message: "Please login as a company" });
    }

    const { title, location, duration, stipend, category, description } = req.body;

    if (!title || !location || !duration || !category || !description) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    const internship = new Internship({
      title,
      location,
      duration,
      stipend: stipend || "Unpaid",
      category,
      description,
      companyId: req.session.user.id,
    });

    await internship.save();

    res.status(201).json({
      message: "Internship posted successfully",
      internship,
    });

  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


// =========================
// ✅ GET ALL INTERNSHIPS (with search + filter)
// =========================
exports.getAllInternships = async (req, res) => {
  try {
    const { search, location, category } = req.query;

    let filter = {};

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    const internships = await Internship.find(filter)
      .populate("companyId", "companyName email")
      .sort({ createdAt: -1 });

    const formatted = internships.map((i) => ({
      _id: i._id,
      title: i.title,
      location: i.location,
      duration: i.duration,
      stipend: i.stipend,
      category: i.category,
      description: i.description,
      company: i.companyId?.companyName,
    }));

    res.json(formatted);

  } catch (err) {
    console.error("GET ALL ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


// =========================
// ✅ GET SINGLE INTERNSHIP
// =========================
exports.getInternshipById = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id)
      .populate("companyId", "companyName email");

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    res.json({
      _id: internship._id,
      title: internship.title,
      location: internship.location,
      duration: internship.duration,
      stipend: internship.stipend,
      category: internship.category,
      description: internship.description,
      company: internship.companyId?.companyName,
      email: internship.companyId?.email,
    });

  } catch (err) {
    console.error("GET ONE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


// =========================
// ✅ GET COMPANY INTERNSHIPS
// =========================
exports.getCompanyInternships = async (req, res) => {
  try {
    if (!req.session.user || req.session.user.role !== "company") {
      return res.status(401).json({ message: "Please login as a company" });
    }

    const internships = await Internship.find({
      companyId: req.session.user.id,
    }).sort({ createdAt: -1 });

    res.json(internships);

  } catch (err) {
    console.error("COMPANY INTERNSHIPS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


// =========================
// ✅ UPDATE INTERNSHIP
// =========================
exports.updateInternship = async (req, res) => {
  try {
    if (!req.session.user || req.session.user.role !== "company") {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    if (internship.companyId.toString() !== req.session.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const updated = await Internship.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};


// =========================
// ✅ DELETE INTERNSHIP (UPDATED 🔥)
// =========================
exports.deleteInternship = async (req, res) => {
  try {
    if (!req.session.user || req.session.user.role !== "company") {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    if (internship.companyId.toString() !== req.session.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    // ✅ 1. Delete internship
    await internship.deleteOne();

    // ✅ 2. Cascade delete applications
    await Application.deleteMany({ internshipId: req.params.id });

    res.json({
      message: "Internship and related applications deleted successfully"
    });

  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};