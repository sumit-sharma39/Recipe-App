import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useRecipes from "../hooks/useRecipe";
import { capitalize } from "../utils/formatter";
import './form.css';

const CATEGORIES = ["Pasta", "Breakfast", "Curry", "Salad", "Dessert", "Soup"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const EMOJIS = ["🍝", "🥑", "🍛", "🥗", "🍫", "🍜", "🥩", "🍕", "🥘", "🍱", "🍲", "🫕"];

const EditRecipe = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getRecipeById, updateRecipe, loading, error } = useRecipes();
    const [form, setForm] = useState(null);

    useEffect(() => {
        const fetch = async () => {
        const data = await getRecipeById(id);
        setForm({
            ...data,
            ingredients: data.ingredients.join("\n"),
            steps: data.steps.join("\n"),
        });
        };
        fetch();
    }, [id , getRecipeById]);

    const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async () => {
        if (!form.title || !form.time) return alert("Please fill in title and time.");
        await updateRecipe(id, {
        ...form,
        time: Number(form.time),
        servings: Number(form.servings),
        ingredients: form.ingredients.split("\n").filter(Boolean),
        steps: form.steps.split("\n").filter(Boolean),
        });
        navigate(`/recipe/${id}`);
    };
    

    if (loading || !form) return <p className="status-text">Loading...</p>;

    return (
        <div className="page">
        <div className="form-page">
            <h1>Edit Recipe</h1>
            <p>Update your recipe details</p>

            {error && <p className="error-text">{error}</p>}

            <div className="form-group">
            <label>Recipe Title</label>
            <input name="title" value={form.title} onChange={handle} />
            </div>

            <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handle} />
            </div>

            <div className="form-group">
            <label>Choose Emoji</label>
            <div className="emoji-picker">
                {EMOJIS.map((e) => (
                <button
                    key={e}
                    className={`emoji-btn ${form.image === e ? "active" : ""}`}
                    onClick={() => setForm({ ...form, image: e })}
                >
                    {e}
                </button>
                ))}
            </div>
            </div>

            <div className="form-row">
            <div className="form-group">
                <label>Category</label>
                <select name="category" value={form.category} onChange={handle}>
                {CATEGORIES.map((c) => <option key={c}>{capitalize(c)}</option>)}
                </select>
            </div>
            <div className="form-group">
                <label>Time (min)</label>
                <input name="time" type="number" value={form.time} onChange={handle} />
            </div>
            <div className="form-group">
                <label>Servings</label>
                <input name="servings" type="number" value={form.servings} onChange={handle} />
            </div>
            </div>

            <div className="form-group">
            <label>Difficulty</label>
            <select name="difficulty" value={form.difficulty} onChange={handle}>
                {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
            </select>
            </div>

            <div className="form-group">
            <label>Ingredients (one per line)</label>
            <textarea name="ingredients" value={form.ingredients} onChange={handle} />
            </div>

            <div className="form-group">
            <label>Steps (one per line)</label>
            <textarea name="steps" value={form.steps} onChange={handle} style={{ minHeight: 120 }} />
            </div>

            <button className="submit-btn" onClick={submit} disabled={loading}>
            {loading ? "Saving..." : "💾 Save Changes"}
            </button>
        </div>
        </div>
    );
};

export default EditRecipe;