const Student = require("../models/Student");
const Company = require("../models/Company");
const Internship = require("../models/Internship");
const Application = require("../models/Application");
const Message = require("../models/Message");
const fs = require("fs");
const path = require("path");


// ======================
// GET DATA
// ======================
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getCompanies = async (req, res) => {
  try {
    const companies = await Company.find();
    res.json(companies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getInternships = async (req, res) => {
  try {
    const internships = await Internship.find().populate("companyId");
    res.json(internships);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('studentId', 'name email') // populate student info
      .populate({
        path: 'internshipId',              // populate internship
        select: 'title companyId',         // select only title + companyId
        populate: { 
          path: 'companyId',               // populate company inside internship
          select: 'companyName'            // get only companyName
        }
      });

    res.json(applications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find();
    res.json(messages);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


// Delete a message by ID
exports.deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Message.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.json({ message: "Message deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
exports.deleteStudent = async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
};

exports.deleteCompany = async (req, res) => {
  try {
    const { id } = req.params;

    const company = await Company.findById(id);

    if (!company) {
      return res.status(404).json({ message: "Company not found" });
    }

    // 🔥 SAFE logo delete (no crash)
    if (company.logo) {
      const logoPath = path.join(__dirname, "..", "uploads", company.logo);

      try {
        if (fs.existsSync(logoPath)) {
          fs.unlinkSync(logoPath);
        } else {
          console.log("Logo file not found:", logoPath);
        }
      } catch (err) {
        console.log("Error deleting logo:", err.message);
      }
    }
    await Internship.deleteMany({ companyId: id });
    await Company.findByIdAndDelete(id);
   

    res.status(200).json({ message: "Company deleted successfully" });

  } catch (error) {
    console.error("Delete Company Error:", error);
    res.status(500).json({ message: error.message });
  }
};
// ======================
// DELETE INTERNSHIP
// ======================
exports.deleteInternship = async (req, res) => {
  try {
    const { id } = req.params;

    const internship = await Internship.findById(id);

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    await Internship.findByIdAndDelete(id);

    res.status(200).json({ message: "Internship deleted successfully" });
  } catch (err) {
    console.error("Delete Internship Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};