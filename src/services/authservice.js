import api from "./Api";

const authService = {
    login: async (email, password) => {
        const { data } = await api.post("/auth/login", { email, password });
        localStorage.setItem("token", data.token);
        return data.user;
    },

    register: async (name, email, password) => {
        const { data } = await api.post("/auth/register", { name, email, password });
        localStorage.setItem("token", data.token);
        return data.user;
    },

    logout: () => {
        localStorage.removeItem("token");
    },

    getMe: async () => {
        const { data } = await api.get("/auth/me");
        return data;
    },

    updateProfile: async (updates) => {
        const { data } = await api.put("/auth/me", updates);
        return data;
    },

    changePassword: async (currentPassword, newPassword) => {
        const { data } = await api.put("/auth/me/password", { currentPassword, newPassword });
        return data;
    },
};

export default authService;