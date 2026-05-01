import { useNavigate } from "react-router-dom";
import useFavorites from "../../hooks/useFavorite";
import { formatCookTime, formatRating, truncate } from "../../utils/formatter";
import './recipe.css';
const RecipeCard = ({ recipe }) => {
    const navigate = useNavigate();
    const { isFavorite, toggleFavorite } = useFavorites();

    return (
        <div className="recipe-card" onClick={() => navigate(`/recipe/${recipe._id}`)}>
        <div className="card-image">
            <span className="card-category">{recipe.category}</span>
            <span className="card-emoji">{recipe.image}</span>
            <button
            className="card-fav"
            onClick={(e) => { e.stopPropagation(); toggleFavorite(recipe._id); }}
            >
            {isFavorite(recipe._id) ? "❤️" : "🤍"}
            </button>
        </div>

        <div className="card-body">
            <h3 className="card-title">{recipe.title}</h3>
            {recipe.description && (
            <p className="card-description">{truncate(recipe.description, 80)}</p>
            )}
            <div className="card-meta">
            <span>⏱ {formatCookTime(recipe.time)}</span>
            <span>👤 {recipe.servings} servings</span>
            <span>👨‍🍳 {recipe.author}</span>
            </div>
            <div className="card-footer">
            <div className="rating">⭐ {formatRating(recipe.rating)}</div>
            <span className={`difficulty ${recipe.difficulty}`}>{recipe.difficulty}</span>
            </div>
        </div>
        </div>
    );
    };

    export default RecipeCard;