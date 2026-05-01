import { useState } from "react";
import useRecipes from "../hooks/useRecipe";
import RecipeCard from "../components/recipecard/Recipecard";
import FilterBar from "../components/Filterbar";
import './home.css';
const CATEGORIES = ["All", "Pasta", "Breakfast", "Curry", "Salad", "Dessert", "Soup"];

function Home() {
    const { recipes, loading, error } = useRecipes();
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All");

    const filtered = recipes.filter((r) => {
        const matchCategory = category === "All" || r.category === category;
        const matchSearch = r.title.toLowerCase().includes(query.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (loading) return <p className="status-text">Loading recipes...</p>;
    if (error) return <p className="status-text error">{error}</p>;

    return (
        <div className="page">
        <div className="hero">
            <h1>Cook Something <span>Delicious</span> Today</h1>
            <p>Discover handpicked recipes from professional chefs and home cooks.</p>
            <div className="hero-search">
            <input
                placeholder="Search recipes…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && setQuery(search)}
            />
            <button onClick={() => setQuery(search)}>Search</button>
            </div>
        </div>

        <FilterBar
            categories={CATEGORIES}
            active={category}
            onChange={setCategory}
        />

        <div className="section-header">
            <h2>{query ? `Results for "${query}"` : category === "All" ? "All Recipes" : category}</h2>
            <span>{filtered.length} recipes</span>
        </div>

        {filtered.length === 0 ? (
            <div className="empty-state">
            <div className="icon">🔍</div>
            <h3>No recipes found</h3>
            <p>Try a different search or category</p>
            </div>
        ) : (
            <div className="recipe-grid">
            {filtered.map((r) => <RecipeCard key={r._id} recipe={r} />)}
            </div>
        )}
        </div>
    );
    };

export default Home;