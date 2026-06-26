const Application = require("../models/Application");
const Internship = require("../models/Internship");
const Offer = require("../models/OfferLetter");

// ======================
// 1. Apply for internship
// ======================
exports.apply = async (req, res) => {
  try {
    const studentId = req.session.user?.id;
    const { internshipId } = req.body;

    if (!studentId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // ✅ Check duplicate
    const existing = await Application.findOne({ studentId, internshipId });
    if (existing) {
      return res.status(400).json({ message: "Already applied" });
    }

    // ✅ Limit (max 3 applications)
    const totalApplications = await Application.countDocuments({ studentId });

    if (totalApplications >= 3) {
      return res.status(400).json({
        message: "You can apply to only 3 internships",
      });
    }

    // ✅ Save application
    const application = new Application({
      studentId,
      internshipId,
    });

    await application.save();

    res.status(201).json({
      message: "Applied successfully",
      application,
    });

  } catch (err) {
    // ✅ Handle duplicate index error
    if (err.code === 11000) {
      return res.status(400).json({
        message: "You already applied",
      });
    }

    console.error("APPLY ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ======================
// 2. Student: get own applications
// ======================
exports.getStudentApplications = async (req, res) => {
  try {
    const studentId = req.session.user?.id;

    if (!studentId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    let data = await Application.find({ studentId })
      .populate({
        path: "internshipId",
        populate: {
          path: "companyId",
          select: "companyName",
        },
      })
      .sort({ createdAt: -1 });

    // ✅ Remove deleted internship records
    data = data.filter(app => app.internshipId);

    res.json(data);

  } catch (err) {
    console.error("STUDENT APPLICATION ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ======================
// 3. Company: get applicants
// ======================
exports.getCompanyApplications = async (req, res) => {
  try {
    const companyId = req.session.user?.id;

    if (!companyId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const internships = await Internship.find({ companyId });
    const internshipIds = internships.map(i => i._id);

    let applications = await Application.find({
      internshipId: { $in: internshipIds },
    })
      .populate("studentId", "name email resume")
      .populate({
        path: "internshipId",
        populate: {
          path: "companyId",
          select: "companyName",
        },
      })
      .sort({ createdAt: -1 });

    // ✅ Remove null internship data
    applications = applications.filter(app => app.internshipId);

    res.json(applications);

  } catch (err) {
    console.error("COMPANY APPLICATION ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ======================
// 4. Company: update application status
// ======================
exports.updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({
      message: "Status updated",
      application,
    });

  } catch (err) {
    console.error("STATUS UPDATE ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// ======================
// 5. Company: get selected applications
// ======================
exports.getSelectedApplications = async (req, res) => {
  try {
    const companyId = req.session.user?.id;

    if (!companyId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const internships = await Internship.find({ companyId });
    const internshipIds = internships.map(i => i._id);

    let applications = await Application.find({
      internshipId: { $in: internshipIds },
      status: { $in: ["Accepted", "Selected"] },
    })
      .populate("studentId", "name email resume")
      .populate({
        path: "internshipId",
        populate: {
          path: "companyId",
          select: "companyName",
        },
      })
      .sort({ updatedAt: -1 });

    // ✅ Remove deleted internship records
    applications = applications.filter(app => app.internshipId);

    // ✅ Attach offer status
    const updatedApplications = await Promise.all(
      applications.map(async (app) => {
        const offer = await Offer.findOne({
          studentId: app.studentId._id,
          internshipId: app.internshipId._id,
          companyId: companyId,
        });

        return {
          ...app.toObject(),
          offerStatus: offer ? "Sent" : "Pending",
          offerFileUrl: offer ? offer.offerFileUrl : null,
        };
      })
    );

    res.json(updatedApplications);

  } catch (err) {
    console.error("SELECTED APPLICATION ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};