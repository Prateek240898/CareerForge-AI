import axios from "axios";

const api = axios.create({
    baseURL: "https://careerforge-ai-243w.onrender.com",
    withCredentials: true,
});


/***
 * @description Service to generate interview report based on user self description, resume and job description
 */
export async function generateInterviewReport({ jobDescription, selfDescription, resumeFile }) {
    const formData = new FormData();
    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    formData.append("resume", resumeFile);

    try {
        const response = await api.post(
            "/api/interview/generate-report",
            formData,
            {
                headers: { "Content-Type": "multipart/form-data" }
            }
        );
        return response.data;
    }
    catch (err) {
        console.log(err);
    }
}

/***
 * @description Service to get interview report by interviewId
 */
export async function getInterviewReportById(interviewId) {
    try {
        const response = await api.get(
            `/api/interview/${interviewId}`
        );
        return response.data;
    }
    catch (err) {
        console.log(err);
    }
}

/***
 * @description Service to get all interview reports of a logged-in user
 */
export async function getAllInterviewReports() {
    try {
        const response = await api.get(
            '/api/interview/all-reports'
        );
        return response.data;
    }
    catch (err) {
        console.log(err);
    }
}

/***
 * @description Service to generate resume pdf of a logged-in user
 */
export async function generateResumePdf(interviewId) {
    try {
        const response = await api.get(
            `/api/interview/download-resume/${interviewId}`,
            null,
            { responseType: "blob" }
        );
        return response.data;
    }
    catch (err) {
        console.log(err);
    }
}
