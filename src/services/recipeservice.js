import api from "./Api";

const recipeService = {
    getAll: async () => {
        const { data } = await api.get("/recipes");
        return data;
    },

    getById: async (id) => {
        const { data } = await api.get(`/recipes/${id}`);
        return data;
    },

    create: async (recipe) => {
        const { data } = await api.post("/recipes", recipe);
        return data;
    },

    update: async (id, recipe) => {
        const { data } = await api.put(`/recipes/${id}`, recipe);
        return data;
    },

    delete: async (id) => {
        await api.delete(`/recipes/${id}`);
    },

    toggleFavorite: async (id) => {
        const { data } = await api.put(`/recipes/${id}/favorite`);
        return data;
    },

    getFavorites: async () => {
        const { data } = await api.get("/recipes/favorites");
        return data;
    },

    getByCategory: async (category) => {
        const { data } = await api.get(`/recipes?category=${category}`);
        return data;
    },

    search: async (query) => {
        const { data } = await api.get(`/recipes?search=${query}`);
        return data;
    },
};

export default recipeService;