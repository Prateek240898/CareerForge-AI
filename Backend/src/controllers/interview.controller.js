const pdfParse = require("pdf-parse");
const { generateInterviewReportByAI, generateResumePdfByAI } = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");
const { generatePdfFromHtml } = require("../middlewares/pdf.middleware");

/**
 * @name generateInterviewReport
 * @description generates new interview report on the basis of user self description, resume pdf and job description
 * @access private 
 */
async function generateInterviewReport(req, res) {
    try {
        const resume = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText();
        const resumeContent = resume.text;

        const { selfDescription, jobDescription } = req.body;

        if (!resumeContent && !selfDescription) {
            return res.status(400).json({
                status: false,
                message: "Atleast Resume or Self-Description is required"
            });
        }

        if (!jobDescription) {
            return res.status(400).json({
                status: false,
                message: "Job Description is required"
            });
        }

        const interviewReportByAI = await generateInterviewReportByAI({
            resume: resumeContent,
            selfDescription,
            jobDescription
        });

        if (!interviewReportByAI) {
            return res.status(500).json({
                status: false,
                message: "Report could not be created. Something went Wrong."
            });
        }

        const interviewReport = await interviewReportModel.create({
            userId: req.user.id,
            jobDescription,
            resume: resumeContent,
            selfDescription,
            ...interviewReportByAI
        });

        return res.status(201).json({
            status: true,
            message: "Interview Report generated successfully",
            interviewReport
        });

    }
    catch (err) {
        return res.status(500).json({
            status: false,
            message: "Something Went Wrong!",
            details: err.message
        });
    }
}

/**
 * @name getInterviewReportById
 * @description Get interview report by interview id
 * @access private 
 */
async function getInterviewReportById(req, res) {
    const { interviewId } = req.params;

    if (!interviewId) {
        return res.status(400).json({
            status: false,
            message: "Interview Id is required"
        });
    }

    try {
        const interviewReport = await interviewReportModel.findById(interviewId);

        if (!interviewReport) {
            return res.status(404).json({
                status: false,
                message: "Interview Report not found"
            });
        }

        return res.status(200).json({
            status: true,
            message: "Interview Report fetched successfully",
            interviewReport
        });
    }
    catch (err) {
        return res.status(500).json({
            status: false,
            message: "Something Went Wrong!",
            details: err.message
        });
    }
}

/**
 * @name getAllInterviewReports
 * @description Get all interview reports of a logged-in user 
 * @access private 
 */
async function getAllInterviewReports(req, res) {
    try {
        const interviewReports = await interviewReportModel.find({ userId: req.user.id }).select('userId targetedRole matchScore createdAt').sort({ createdAt: -1 });

        return res.status(200).json({
            status: true,
            message: "Interview Reports fetched successfully",
            interviewReports
        });
    }
    catch (err) {
        return res.status(500).json({
            status: false,
            message: "Something Went Wrong!",
            details: err.message
        });
    }
}


/**
 * @name generateResumePdf
 * @description generates new resume pdf on the basis of user self description, current resume and job description 
 * @access private 
 */
async function generateResumePdf(req, res) {
    const { interviewId } = req.params;

    if (!interviewId) {
        return res.status(400).json({
            status: false,
            message: "Interview Id is required"
        });
    }

    try {
        const interviewReport = await interviewReportModel.findById(interviewId);

        if (!interviewReport) {
            return res.status(404).json({
                status: false,
                message: "Interview Report not found"
            });
        }

        const { resume, selfDescription, jobDescription, targetedRole } = interviewReport;

        const aiResponse = await generateResumePdfByAI({
            resume,
            selfDescription,
            jobDescription
        });

        const pdfBuffer = await generatePdfFromHtml(aiResponse.html);

        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=Resume_${targetedRole}_${interviewId}.pdf`
        });

        return res.send(pdfBuffer);

    } catch (err) {
        return res.status(500).json({
            status: false,
            message: "Something Went Wrong!",
            details: err.message
        });
    }
}

module.exports = { generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResumePdf };
