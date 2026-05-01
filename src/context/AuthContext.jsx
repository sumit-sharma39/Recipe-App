import { useState, useEffect } from "react";
import axios from "../services/Api";
import { createContext } from "react";

    export const AuthContext = createContext();

    const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const savedUser = localStorage.getItem("user");
        if (token && savedUser && savedUser !== "undefined") { 
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await axios.post("/auth/login", { email, password });
            setUser(data.user);
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            return true;
        } catch(err) {
            setError(err.response?.data?.error || err.response?.data?.message || "Something went wrong");
            return false;
        } finally {
            setLoading(false);
        }
    };

    const register = async (name , username, email, password) => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await axios.post("/auth/register", {name ,  username, email, password });
            setUser(data.user);
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            return true;
        } catch(err) {
            setError(err.response?.data?.error || err.response?.data?.message || "Something went wrong");
            return false;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    };

    return (
        <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;