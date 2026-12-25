export default function IngredientList(props) {
  return (
    <section className="section">
      <h2>Ingredients on hand: </h2>
      <ul className="ingredients">{props.ingredientElements}</ul>
      {props.ingredientElements.length > 3 && (
        <div className="get-a-recipe">
          <div className="get-a-recipe-text">
            <h3>Ready for a recipe?</h3>
            <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button onClick={props.toggleRecipeShown}>Get a recipe</button>
        </div>
      )}
    </section>
  );
}
