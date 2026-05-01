const IngredientList = ({ ingredients }) => {
  if (!ingredients || ingredients.length === 0) {
    return <p className="empty-text">No ingredients listed.</p>;
  }

  return (
    <ul className="ingredient-list">
      {ingredients.map((ingredient, i) => (
        <li key={i} className="ingredient-item">
          <span className="ingredient-dot" />
          <span>{ingredient}</span>
        </li>
      ))}
    </ul>
  );
};

export default IngredientList;