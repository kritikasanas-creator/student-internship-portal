const OfferLetter = require("../models/OfferLetter");
const Application = require("../models/Application");
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

// Generate offer letter
exports.generateOfferLetter = async (req, res) => {
  try {
    const { applicationId } = req.body;
    if (!applicationId) return res.status(400).json({ message: "Application ID is required" });

    const application = await Application.findById(applicationId)
      .populate("studentId")
      .populate({
        path: "internshipId",
        populate: { path: "companyId" }
      });

    if (!application) return res.status(404).json({ message: "Application not found" });

    const student = application.studentId;
    const internship = application.internshipId;
    const company = internship.companyId;

    // ✅ Update application status if needed
    application.status = "Accepted"; // Make sure this matches your enum
    await application.save();

    // ✅ Create uploads folder if missing
    const uploadsDir = path.join(__dirname, "../uploads");
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

    // ✅ PDF file
    const fileName = `offer_${application._id}.pdf`;
    const filePath = path.join(uploadsDir, fileName);

    // ✅ Create PDF
    const doc = new PDFDocument();
    doc.pipe(fs.createWriteStream(filePath));

    doc.fontSize(18).text("Offer Letter", { align: "center" });
    doc.moveDown();
    doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`);
    doc.moveDown();
    doc.text(`Dear ${student.name},`);
    doc.moveDown();
    doc.text(`Congratulations!`);
    doc.moveDown();
    doc.text(`We are pleased to offer you the position of ${internship.title} at ${company.companyName}.`);
    doc.moveDown();
    doc.text(`Location: ${internship.location}`);
    doc.text(`Stipend: ${internship.stipend}`);
    doc.moveDown();
    doc.text("We look forward to working with you.");
    doc.moveDown();
    doc.text("Regards,");
    doc.text(company.companyName);

    doc.end();

    // ✅ Save in DB
    const offer = new OfferLetter({
      studentId: student._id,
      companyId: company._id,
      internshipId: internship._id,
      offerFileUrl: `uploads/${fileName}` // relative path
    });

    await offer.save();

    res.json({ message: "Offer letter generated successfully", file: offer.offerFileUrl, offer });
  } catch (err) {
    console.error("Offer generation error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Fetch offers for logged-in student
exports.getStudentOffers = async (req, res) => {
  try {
    const user = req.session.user;
    if (!user || user.role !== "student") return res.status(401).json({ message: "Please login as student" });

    const offers = await OfferLetter.find({ studentId: user.id })
      .populate("companyId")
      .populate("internshipId");

    const formatted = offers.map((o) => ({
      _id: o._id,
      companyName: o.companyId?.companyName || "Company",
      internshipTitle: o.internshipId?.title || "Internship",
      offerLetter: `http://localhost:5000/${o.offerFileUrl}` // absolute URL for frontend
    }));

    res.json(formatted);
  } catch (err) {
    console.error("Error fetching student offers:", err);
    res.status(500).json({ message: "Server error" });
  }
};