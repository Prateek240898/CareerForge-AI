import { generateInterviewReport, getInterviewReportById, getAllInterviewReports, generateResumePdf } from "../services/interview.api";
import { useContext, useEffect } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";

export const useInterview = () => {
    const context = useContext(InterviewContext);
    const { interviewId } = useParams();

    if (!context) {
        throw new Error("useInerview must be used within an InterviewContext");
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context;

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        let response;
        try {
            setLoading(true);
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile });
            if (response.status) {
                setReport(response.interviewReport);
            }
        }
        finally {
            setLoading(false);
        }
        return response.interviewReport;
    };

    const getReportById = async (interviewId) => {
        let response;
        try {
            setLoading(true);
            response = await getInterviewReportById(interviewId);
            if (response.status) {
                setReport(response.interviewReport);
            }
        }
        finally {
            setLoading(false);
        }
        return response.interviewReport;
    };

    const getReports = async () => {
        let response;
        try {
            setLoading(true);
            response = await getAllInterviewReports();
            if (response.status) {
                setReports(response.interviewReports);
            }
        }
        finally {
            setLoading(false);
        }
        return response.interviewReports;
    };

    const getResumePdf = async (interviewId) => {
        let response;
        try {
            setLoading(true);
            response = await generateResumePdf(interviewId);
            const url = window.URL.createObjectURL(new Blob([response]), { type: "application/json" });
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", `Resume_${interviewId}.pdf`);
            document.body.appendChild(link);
            link.click();
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId);
        }
        else {
            getReports();
        }
    }, [interviewId]);

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf };
};