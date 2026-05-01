// hooks/useRecipe.js — replace entire file with this:
import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

const useRecipes = () => {
    const context = useContext(RecipeContext);
    if (!context)
        throw new Error("useRecipes must be used within a RecipeProvider");
    return context;
};

export default useRecipes;