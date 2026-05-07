import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getUserDetails } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async ({ email, password }) => {
        try {
            setLoading(true);
            const data = await login({ email, password });
            if (data.status) {
                setUser(data.user);
            }
        }
        finally {
            setLoading(false);
        }

    }

    const handleRegister = async ({ username, email, password }) => {
        try {
            setLoading(true);
            const data = await register({ username, email, password });
            if (data.status) {
                setUser(data.user);
            }
        }
        finally {
            setLoading(false);
        }
    }

    const handleLogout = async () => {
        try {
            setLoading(true);
            const data = await logout();
            if (data.status) {
                setUser(null);
            }
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const getAndSetuser = async () => {
            try {
                const data = await getUserDetails();
                if (data.status) {
                    setUser(data.user);
                }
            }
            catch (err) {
            }
            finally {
                setLoading(false);
            }
        }

        getAndSetuser();
    }, [])

    return { user, loading, handleRegister, handleLogin, handleLogout };
}