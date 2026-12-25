import React from "react";

import IngredientList from "./IngredientList";
import Recipe from "./Recipe";

import { fetchRecipe } from "./Ai";

export default function Main() {
  const [ingredients, setIngredients] = React.useState([]);

  const ingredientElements = ingredients.map((i) => <li>{i}</li>);

  function addIngredient(formData) {
    const ingredient = formData.get("ingredient");

    ingredient.trim() != ""
      ? setIngredients((prev) => [...prev, ingredient])
      : null;
  }

  const [recipe, setRecipe] = React.useState("");

  async function getRecipe() {
    const data = await fetchRecipe(ingredients);
    setRecipe(data);
  }

  return (
    <div className="main">
      <form action={addIngredient} className="add-ingredient-form">
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add Ingredient"
          name="ingredient"
        />
        <button>+ Add Ingredient</button>
      </form>

      {ingredientElements.length > 0 && (
        <IngredientList
          ingredientElements={ingredientElements}
          toggleRecipeShown={getRecipe}
        />
      )}

      {recipe && <Recipe recipe={recipe} />}
    </div>
  );
}
