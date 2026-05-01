import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useRecipes from "../hooks/useRecipe";
import { capitalize } from "../utils/formatter";
import './form.css';

const CATEGORIES  = ["Pasta", "Breakfast", "Curry", "Salad", "Dessert", "Soup"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const EMOJIS = ["🍝","🥑","🍛","🥗","🍫","🍜","🥩","🍕","🥘","🍱","🍲","🫕"];

export default function AddRecipe() {
    const { addRecipe, loading, error } = useRecipes();
    const navigate = useNavigate();
    const [imageFile, setImageFile] = useState(null);
    const [form, setForm] = useState({
        title: "", category: "Pasta", time: "", servings: "",
        difficulty: "Easy", image: "🍽️", ingredients: "", steps: "", description: "",
    });

    const submit = async () => {
        if (!form.title || !form.time) return alert("Please fill in title and time.");
        await addRecipe({
            ...form,
            time:        Number(form.time),
            servings:    Number(form.servings) || 2,
            ingredients: form.ingredients.split("\n").filter(Boolean),
            steps:       form.steps.split("\n").filter(Boolean),
        }, imageFile); // ← pass imageFile as second argument, called once
        navigate("/");
    };

    const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    return (
        <div className="form-page">
            <h1>Add a Recipe</h1>
            <p>Share your recipe with everyone!</p>

            {error && <p className="error-text">{error}</p>}

            <div className="form-group">
                <label>Recipe Title</label>
                <input name="title" placeholder="e.g. Creamy Tuscan Chicken" value={form.title} onChange={handle} />
            </div>

            <div className="form-group">
                <label>Description</label>
                <textarea name="description" placeholder="Brief description of the recipe..." value={form.description} onChange={handle} />
            </div>

            <div className="form-group">
                <label>Choose Emoji</label>
                <div className="emoji-picker">
                    {EMOJIS.map((e) => (
                        <button key={e} className={`emoji-btn ${form.image === e ? "active" : ""}`}
                            onClick={() => setForm({ ...form, image: e })}>{e}</button>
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
                    <input name="time" type="number" placeholder="30" value={form.time} onChange={handle} />
                </div>
                <div className="form-group">
                    <label>Servings</label>
                    <input name="servings" type="number" placeholder="4" value={form.servings} onChange={handle} />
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
                <textarea name="ingredients" placeholder={"200g pasta\n2 eggs\n50g cheese"} value={form.ingredients} onChange={handle} />
            </div>

            <div className="form-group">
                <label>Steps (one per line)</label>
                <textarea name="steps" placeholder={"Boil water.\nCook pasta.\nMix and serve."} value={form.steps} onChange={handle} style={{ minHeight: 120 }} />
            </div>

            <div className="form-group">
                <label>Recipe Image</label>
                <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
            </div>

            <button className="submit-btn" onClick={submit} disabled={loading}>
                {loading ? "Publishing..." : "🍳 Publish Recipe"}
            </button>
        </div>
    );
}