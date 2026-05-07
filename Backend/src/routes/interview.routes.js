const { Router } = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middlewares/file.middleware");

const interviewRouter = Router();

/**
 * @route POST /api/interview/generate-report
 * @description Generates interview report
 * @access private 
 */
interviewRouter.post("/generate-report", authMiddleware.authUser, upload.single("resume"), interviewController.generateInterviewReport);

/**
 * @route GET /api/interview/all-reports
 * @description Get all interview reports of a logged-in user
 * @access private
 */
interviewRouter.get("/all-reports", authMiddleware.authUser, interviewController.getAllInterviewReports);

/**
 * @route GET /api/interview/download-resume/:interviewId
 * @description Downloads resume pdf by interview id
 * @access private
 */
interviewRouter.get("/download-resume/:interviewId", authMiddleware.authUser, interviewController.generateResumePdf);

/**
 * @route GET /api/interview/:interviewId
 * @description Get interview report by interview id
 * @access private
 */
interviewRouter.get("/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportById);

module.exports = interviewRouter;