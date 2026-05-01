import useFavorites from "../hooks/useFavorite";
import RecipeCard from "../components/recipecard/Recipecard";
import './fav.css';
const Favorites = () => {
    const { favorites, favoritesCount } = useFavorites();

    return (
        <div className="page">
        <div className="page-header">
            <h1>Saved Recipes</h1>
            <p>{favoritesCount} recipe{favoritesCount !== 1 ? "s" : ""} saved</p>
        </div>

        {favoritesCount === 0 ? (
            <div className="empty-state">
            <div className="icon">🤍</div>
            <h3>No saved recipes yet</h3>
            <p>Tap the heart on any recipe to save it here</p>
            </div>
        ) : (
            <div className="recipe-grid">
            {favorites.map((r) => <RecipeCard key={r._id} recipe={r} />)}
            </div>
        )}
        </div>
    );
};

export default Favorites;