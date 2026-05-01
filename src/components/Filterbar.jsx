import './Filter.css';
const FilterBar = ({ categories, active, onChange }) => {
    return (
        <div className="filter-bar">
        {categories.map((cat) => (
            <button
            key={cat}
            className={`filter-pill ${active === cat ? "active" : ""}`}
            onClick={() => onChange(cat)}
            >
            {cat}
            </button>
        ))}
        </div>
    );
    };

export default FilterBar;