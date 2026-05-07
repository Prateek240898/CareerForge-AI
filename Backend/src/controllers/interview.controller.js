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

        // const aiResponse = await generateResumePdfByAI({
        //     resume,
        //     selfDescription,
        //     jobDescription
        // });

        // console.log(aiResponse);

        const aiResponse = {
            html: `<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Resume - Prateek Agrawal</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.5;
            color: #333;
            margin: 0;
            padding: 0;
            background-color: #fff;
        }

        .container {
            width: 90%;
            max-width: 800px;
            margin: 20px auto;
            padding: 30px;
            border: 1px solid #eee;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
        }

        h1 {
            margin: 0;
            color: #2c3e50;
            font-size: 28px;
            text-transform: uppercase;
            border-bottom: 2px solid #3498db;
            padding-bottom: 10px;
        }

        h2 {
            font-size: 18px;
            color: #2980b9;
            text-transform: uppercase;
            margin-top: 25px;
            margin-bottom: 10px;
            border-bottom: 1px solid #ddd;
        }

        .contact-info {
            margin-top: 10px;
            font-size: 14px;
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            color: #555;
        }

        .contact-info span {
            margin-right: 15px;
        }

        .summary {
            margin-top: 15px;
            text-align: justify;
            font-size: 14px;
        }

        .skills-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            font-size: 14px;
        }

        .experience-item {
            margin-bottom: 20px;
        }

        .job-header {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            font-weight: bold;
            font-size: 15px;
        }

        .job-title {
            color: #2c3e50;
        }

        .company {
            color: #7f8c8d;
        }

        .date {
            font-size: 13px;
            color: #7f8c8d;
        }

        ul {
            margin-top: 5px;
            padding-left: 20px;
            font-size: 14px;
        }

        li {
            margin-bottom: 4px;
        }

        .project-title {
            font-weight: bold;
            font-size: 14px;
            margin-top: 10px;
            color: #34495e;
        }

        .tech-stack {
            font-size: 13px;
            font-style: italic;
            color: #666;
            margin-bottom: 5px;
        }
    </style>
</head>

<body>
    <div class="container">Prateek Agrawal<div class="contact-info">📍 Indore, India📞 +91-7999344371✉️
            prateekagrawal2498@gmail.com🔗 linkedin.com/in/prateekagrawal2498Professional Summary<p class="summary">
                Results-driven Full Stack Developer with 2.5 years of professional experience specializing in building
                scalable web applications. Proficient in the MERN and MEAN stacks, with deep expertise in Node.js,
                Express.js, and MongoDB. Strong background in developing real-time systems using Socket.io and RESTful
                APIs. Proven ability to transition seamlessly between frontend frameworks (React/Angular) to deliver
                high-performance, user-centric solutions. Skilled in optimizing database performance (SQL/NoSQL) and
                implementing secure JWT-based authentication.Technical Skills
            <div class="skills-grid">Backend: Node.js, Express.js, RESTful APIs, WebSockets (Socket.io), Sequelize
                ORMFrontend: React.js (Familiar), Angular, JavaScript (ES6+), TypeScript, HTML5, CSS3,
                BootstrapDatabase: MongoDB, MySQL, MongoDB CompassTools & DevOps: Git (GitHub/GitLab), Postman, Swagger,
                JWT, i18n, Agile MethodologiesProfessional Experience<div class="experience-item">
                    <div class="job-header"><span class="job-title">Full Stack Developer (MERN/MEAN)<span
                                class="date">June 2023 – Present<div class="company">Abacus Consultancy Services (I) Pvt
                                    Ltd, IndoreArchitect and maintain robust backend services using Node.js and
                                    Express.js, facilitating high-traffic web applications.Design and optimize MongoDB
                                    schemas and MySQL databases for performance, ensuring data integrity and
                                    scalability.Develop high-performance REST APIs with secure JWT authentication and
                                    role-based access control (RBAC).Collaborate on frontend development, utilizing
                                    component-based architecture and state management principles transferable to
                                    React.js environments.Integrated third-party payment gateways (Razorpay) and
                                    established real-time communication channels via Socket.io.Enhanced application
                                    reliability through rigorous debugging, performance tuning, and participating in
                                    peer code reviews.Streamlined deployment processes using Git for version control
                                    across development and production environments.Key Projects<div
                                        class="experience-item">
                                        <div class="project-title">Viben URL Ordering & POS System<div
                                                class="tech-stack">Node.js, Express.js, SQL, Angular (Frontend),
                                                Razorpay IntegrationEngineered a high-concurrency ordering system
                                                deployed across 90+ movie screens.Built RESTful APIs in Node.js for
                                                optimized SQL operations, handling thousands of daily
                                                transactions.Implemented real-time order status updates and secure
                                                payment processing.<div class="project-title">ArrowSys Order Tracking
                                                    System (Real-Time)<div class="tech-stack">Node.js, Express.js,
                                                        MySQL, Socket.io, Multi-language (i18n)Developed a real-time
                                                        syncing system for restaurant POS data across multiple
                                                        outlets.Utilized Socket.io for instant status notifications and
                                                        UUID-based dynamic URL filtering.Managed complex backend logic
                                                        for dynamic language switching (i18n) synchronized with the
                                                        frontend.<div class="project-title">MEKAR IPIA & Maven CRM
                                                            Technologies<div class="tech-stack">MongoDB, Express.js,
                                                                Node.js, Angular, JavaScriptDeveloped comprehensive
                                                                business automation tools for lead tracking, sales
                                                                monitoring, and reporting.Optimized database queries in
                                                                MongoDB to reduce reporting latency by 30%.Refactored
                                                                legacy code into modular, reusable components to improve
                                                                maintainability.Education<div class="experience-item">
                                                                    <div class="job-header"><span
                                                                            class="job-title">Bachelor of Engineering
                                                                            (B.E.)<span class="date">Aug 2016 – Aug 2020
                                                                                <div class="company">Acropolis Institute
                                                                                    of Technology & Research, Indore
                                                                                </div>
                                                                            </span>
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </span>
                        </span>
                    </div>
                </div>
            </div>
            </p>
        </div>
</body>

</html>`
        };

        const pdfBuffer = await generatePdfFromHtml(aiResponse.html);
        console.log(pdfBuffer);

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