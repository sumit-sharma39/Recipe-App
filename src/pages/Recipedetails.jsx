import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useRecipes from "../hooks/useRecipe";
import useFavorites from "../hooks/useFavorite";
import useAuth from "../hooks/useAuth";
import { formatCookTime, formatServings } from "../utils/formatter";
import './recipedetails.css';

const RecipeDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getRecipeById, deleteRecipe, loading, error } = useRecipes();
    const { isFavorite, toggleFavorite } = useFavorites();
    const { user } = useAuth();
    const [recipe, setRecipe] = useState(null);

    useEffect(() => {
        const getRecipe = async () => {
            const data = await getRecipeById(id);
            setRecipe(data);
        };
        getRecipe();
    }, [id, getRecipeById]);

    const handleDelete = async () => {
        if (!window.confirm("Delete this recipe?")) return;
        await deleteRecipe(id);
        navigate("/");
    };

    if (loading) return <p className="status-text">Loading...</p>;
    if (error)   return <p className="status-text error">{error}</p>;
    if (!recipe) return null;

    const isOwner = user && user.id === recipe.authorId;

    return (
        <div className="page">
            <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

            <div className="detail-hero">
                <span className="detail-emoji">{recipe.image}</span>
                <div className="detail-category-tag">{recipe.category}</div>
                <h1 className="detail-title">{recipe.title}</h1>
                <div className="detail-meta">
                    <span>⏱ {formatCookTime(recipe.time)}</span>
                    <span>👤 {formatServings(recipe.servings)}</span>
                    <span>👨‍🍳 {recipe.author}</span>
                    <span className={`difficulty ${recipe.difficulty}`}>{recipe.difficulty}</span>
                </div>

                <button className="btn-favorite" onClick={() => toggleFavorite(recipe._id)}>
                    {isFavorite(recipe._id) ? "❤️ Saved" : "🤍 Save Recipe"}
                </button>

                {/* only show to the recipe creator */}
                {isOwner && (
                    <div className="owner-actions">
                        <button onClick={() => navigate(`/recipe/${id}/edit`)}>✏️ Edit</button>
                        <button onClick={handleDelete}>🗑️ Delete</button>
                    </div>
                )}
            </div>

            <div className="detail-content">
                <div className="ingredients-card">
                    <h3>🛒 Ingredients</h3>
                    {recipe.ingredients.map((ing, i) => (
                        <div key={i} className="ingredient-item">
                            <span className="ingredient-dot" />{ing}
                        </div>
                    ))}
                </div>

                <div className="steps-card">
                    <h3>📋 Instructions</h3>
                    {recipe.steps.map((step, i) => (
                        <div key={i} className="step-item">
                            <span className="step-num">{i + 1}</span>
                            <span>{step}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RecipeDetail;