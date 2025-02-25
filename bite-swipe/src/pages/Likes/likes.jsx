import React, { useState } from "react";
import { useRecipes } from "../../context/RecipeContext";
import "./likes.css";

export default function Likes() {
  const { likedRecipes, unlikeRecipe, error } = useRecipes();
  const [showDetails, setShowDetails] = useState({});

  const getIngredients = (recipe) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure} ${ingredient}`.trim());
      }
    }
    return ingredients;
  };

  const toggleDetails = (recipeId) => {
    setShowDetails(prev => ({
      ...prev,
      [recipeId]: !prev[recipeId]
    }));
  };

  // Remove recipe from liked recipes
  const handleRemove = (recipeId) => {
    unlikeRecipe(recipeId);
  };

  return (
    <div className="likes-page">
      <h1 className="likes-title">Liked Recipes: 👅</h1>
      
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {likedRecipes.length === 0 ? (
        <div className="no-likes-message">
          <p>You haven't liked any recipes yet!</p>
          <p>Start swiping to discover and save your favorite recipes.</p>
        </div>
      ) : (
        <div className="likes-grid">
          {likedRecipes.map((recipe) => (
            <div key={recipe.idMeal} className="liked-recipe-card">
              <div className="liked-recipe-image-container">
                <img
                  src={recipe.strMealThumb}
                  alt={recipe.strMeal}
                  className="liked-recipe-image"
                />
                <button
                  onClick={() => handleRemove(recipe.idMeal)}
                  className="remove-button"
                  aria-label="Remove from likes"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    strokeWidth="1.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>

              <div className="liked-recipe-content">
                <h2 className="liked-recipe-title">{recipe.strMeal}</h2>
                <p className="liked-recipe-category">
                  {recipe.strCategory} • {recipe.strArea}
                </p>
                
                <div className="liked-recipe-tags">
                  {recipe.strTags &&
                    recipe.strTags.split(",").map((tag, i) => (
                      <span key={i} className="liked-tag">
                        {tag.trim()}
                      </span>
                    ))}
                </div>

                <button
                  className="details-toggle-button"
                  onClick={() => toggleDetails(recipe.idMeal)}
                >
                  {showDetails[recipe.idMeal] ? "Hide Details" : "Show Details"}
                </button>

                {showDetails[recipe.idMeal] && (
                  <div className="liked-recipe-details">
                    <div className="ingredients-section">
                      <h3>Ingredients:</h3>
                      <ul className="liked-ingredients-list">
                        {getIngredients(recipe).map((ingredient, i) => (
                          <li key={i}>{ingredient}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="instructions-section">
                      <h3>Instructions:</h3>
                      <p className="liked-instructions">{recipe.strInstructions}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}