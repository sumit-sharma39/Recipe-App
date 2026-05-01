import { useState, useEffect } from "react";
import api from "../services/Api";
import { RecipeContext } from "./RecipeContext";

export const RecipeProvider = ({ children }) => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchRecipes = async () => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await api.get("/recipes");
            setRecipes(data);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch recipes");
        } finally {
            setLoading(false);
        }
    };

    const getRecipeById = async (id) => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await api.get(`/recipes/${id}`);
            return data;
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch recipe");
        } finally {
            setLoading(false);
        }
    };

    const CloudImg = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" }, // ← add this
    });
    return data.url;
};

    const addRecipe = async (recipe, file) => {
        setLoading(true);
        setError(null);
        try {
            const imageUrl = file ? await CloudImg(file) : recipe.image;
            const { data } = await api.post("/recipes", { ...recipe, image: imageUrl });
            setRecipes((prev) => [data, ...prev]);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to add recipe");
        } finally {
            setLoading(false);
        }
    };

    const updateRecipe = async (id, updatedRecipe) => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await api.put(`/recipes/${id}`, updatedRecipe);
            setRecipes((prev) => prev.map((r) => (r._id === id ? data : r)));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update recipe");
        } finally {
            setLoading(false);
        }
    };

    const deleteRecipe = async (id) => {
        setLoading(true);
        setError(null);
        try {
            await api.delete(`/recipes/${id}`);
            setRecipes((prev) => prev.filter((r) => r._id !== id));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete recipe");
        } finally {
            setLoading(false);
        }
    };

    const toggleFavorite = async (id) => {
        try {
            const { data } = await api.put(`/recipes/${id}/favorite`);
            setRecipes((prev) => prev.map((r) => (r._id === id ? data : r)));
        } catch (err) {
            setError(err.response?.data?.message || "Failed to update favorite");
        }
    };

    useEffect(() => {
        fetchRecipes();
    }, []);

    return (
        <RecipeContext.Provider value={{
            recipes, loading, error,
            fetchRecipes, getRecipeById,
            addRecipe, updateRecipe,
            deleteRecipe, toggleFavorite,
        }}>
            {children}
        </RecipeContext.Provider>
    );
};