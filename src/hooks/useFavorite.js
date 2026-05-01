import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

const useFavorite = () => {
    const {recipes , toggleFavorite} = useContext(RecipeContext);
    if(!recipes) {
        throw new Error("useFavorite must be used within a RecipeProvider");

    }
    const favorites = recipes.filter((r) => r.isFavorite);
    const isFavorite = (id) => favorites.some((r) => r._id === id);
    const favoritesCount = favorites.length;
    return {favorites, isFavorite, toggleFavorite, favoritesCount};
};
export default useFavorite;