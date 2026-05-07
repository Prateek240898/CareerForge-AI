import axios from "axios";

const api = axios.create({
    baseURL: "https://careerforge-ai-243w.onrender.com",
    withCredentials: true
});

export async function register({ username, email, password }) {
    try {
        const response = await api.post(
            '/api/auth/register',
            { username, email, password },
        );
        return response.data;
    }
    catch (err) {
        console.log(err);
    }
}

export async function login({ email, password }) {
    try {
        const response = await api.post(
            '/api/auth/login',
            { email, password },
        );
        return response.data;
    }
    catch (err) {
        console.log(err);
    }
}

export async function logout() {
    try {
        const response = await api.get(
            '/api/auth/login',
        );
        return response.data;
    }
    catch (err) {
        console.log(err);
    }
}

export async function getUserDetails() {
    try {
        const response = await api.get(
            '/api/auth/user-details',
        );
        return response.data;
    }
    catch (err) {
        console.log(err);
    }
}
