import React, { useState, useEffect } from "react";
import "./likes.css";

export default function Likes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const fetchRecipes = async () => {
    setLoading(true);
    setError(null);
    try {
      const recipePromises = Array(5)
        .fill()
        .map(async () => {
          const response = await fetch(
            "https://www.themealdb.com/api/json/v1/1/random.php"
          );
          if (!response.ok) throw new Error("Failed to fetch recipe");
          const data = await response.json();
          return data.meals[0];
        });

      const newRecipes = await Promise.all(recipePromises);
      setRecipes((prevRecipes) => [...prevRecipes, ...newRecipes]);
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
      console.error("Error fetching recipes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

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

  return (
    <>
      <div className="likes-page">
        <h1 class="title">Liked Recipes: 👅</h1>
        <div className="swipe-container">
          {loading && recipes.length === 0 && (
            <div className="loading-text">Loading recipes...</div>
          )}

          {error && (
            <div className="error-message">
              {error}
              <button onClick={fetchRecipes} className="retry-button">
                Retry
              </button>
            </div>
          )}

          <div className="element">
            <div className="card-container">
              {recipes.map((recipe, index) => (
                <div
                  key={recipe.idMeal}
                  className={`recipe-card ${
                    index === recipes.length - 1 ? "top-card" : ""
                  }`}
                >
                  {index === recipes.length - 1 && (
                    <div className="card-inner">
                      <div className="card-front">
                        <img
                          src={recipe.strMealThumb}
                          alt={recipe.strMeal}
                          className="recipe-image"
                          onClick={() => setShowDetails(!showDetails)}
                        />
                        <div className="recipe-content">
                          <h2 className="recipe-title">{recipe.strMeal}</h2>
                          <p className="recipe-category">
                            {recipe.strCategory} • {recipe.strArea}
                          </p>
                          <div className="recipe-tags">
                            {recipe.strTags &&
                              recipe.strTags.split(",").map((tag, i) => (
                                <span key={i} className="tag">
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        </div>
                        <div className="action-buttons"></div>
                        {showDetails && (
                          <div className="recipe-details">
                            <h3>Ingredients:</h3>
                            <ul className="ingredients-list">
                              {getIngredients(recipe).map((ingredient, i) => (
                                <li key={i}>{ingredient}</li>
                              ))}
                            </ul>
                            <h3>Instructions:</h3>
                            <p className="instructions">
                              {recipe.strInstructions}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="card-container">
              {recipes.map((recipe, index) => (
                <div
                  key={recipe.idMeal}
                  className={`recipe-card ${
                    index === recipes.length - 3 ? "top-card" : ""
                  }`}
                >
                  {index === recipes.length - 3 && (
                    <div className="card-inner">
                      <div className="card-front">
                        <img
                          src={recipe.strMealThumb}
                          alt={recipe.strMeal}
                          className="recipe-image"
                          onClick={() => setShowDetails(!showDetails)}
                        />
                        <div className="recipe-content">
                          <h2 className="recipe-title">{recipe.strMeal}</h2>
                          <p className="recipe-category">
                            {recipe.strCategory} • {recipe.strArea}
                          </p>
                          <div className="recipe-tags">
                            {recipe.strTags &&
                              recipe.strTags.split(",").map((tag, i) => (
                                <span key={i} className="tag">
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        </div>
                        <div className="action-buttons"></div>
                        {showDetails && (
                          <div className="recipe-details">
                            <h3>Ingredients:</h3>
                            <ul className="ingredients-list">
                              {getIngredients(recipe).map((ingredient, i) => (
                                <li key={i}>{ingredient}</li>
                              ))}
                            </ul>
                            <h3>Instructions:</h3>
                            <p className="instructions">
                              {recipe.strInstructions}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="card-container">
              {recipes.map((recipe, index) => (
                <div
                  key={recipe.idMeal}
                  className={`recipe-card ${
                    index === recipes.length - 2 ? "top-card" : ""
                  }`}
                >
                  {index === recipes.length - 2 && (
                    <div className="card-inner">
                      <div className="card-front">
                        <img
                          src={recipe.strMealThumb}
                          alt={recipe.strMeal}
                          className="recipe-image"
                          onClick={() => setShowDetails(!showDetails)}
                        />
                        <div className="recipe-content">
                          <h2 className="recipe-title">{recipe.strMeal}</h2>
                          <p className="recipe-category">
                            {recipe.strCategory} • {recipe.strArea}
                          </p>
                          <div className="recipe-tags">
                            {recipe.strTags &&
                              recipe.strTags.split(",").map((tag, i) => (
                                <span key={i} className="tag">
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        </div>
                        <div className="action-buttons"></div>
                        {showDetails && (
                          <div className="recipe-details">
                            <h3>Ingredients:</h3>
                            <ul className="ingredients-list">
                              {getIngredients(recipe).map((ingredient, i) => (
                                <li key={i}>{ingredient}</li>
                              ))}
                            </ul>
                            <h3>Instructions:</h3>
                            <p className="instructions">
                              {recipe.strInstructions}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="card-container">
              {recipes.map((recipe, index) => (
                <div
                  key={recipe.idMeal}
                  className={`recipe-card ${
                    index === recipes.length - 4 ? "top-card" : ""
                  }`}
                >
                  {index === recipes.length - 4 && (
                    <div className="card-inner">
                      <div className="card-front">
                        <img
                          src={recipe.strMealThumb}
                          alt={recipe.strMeal}
                          className="recipe-image"
                          onClick={() => setShowDetails(!showDetails)}
                        />
                        <div className="recipe-content">
                          <h2 className="recipe-title">{recipe.strMeal}</h2>
                          <p className="recipe-category">
                            {recipe.strCategory} • {recipe.strArea}
                          </p>
                          <div className="recipe-tags">
                            {recipe.strTags &&
                              recipe.strTags.split(",").map((tag, i) => (
                                <span key={i} className="tag">
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        </div>
                        <div className="action-buttons"></div>
                        {showDetails && (
                          <div className="recipe-details">
                            <h3>Ingredients:</h3>
                            <ul className="ingredients-list">
                              {getIngredients(recipe).map((ingredient, i) => (
                                <li key={i}>{ingredient}</li>
                              ))}
                            </ul>
                            <h3>Instructions:</h3>
                            <p className="instructions">
                              {recipe.strInstructions}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="card-container">
              {recipes.map((recipe, index) => (
                <div
                  key={recipe.idMeal}
                  className={`recipe-card ${
                    index === recipes.length - 5 ? "top-card" : ""
                  }`}
                >
                  {index === recipes.length - 5 && (
                    <div className="card-inner">
                      <div className="card-front">
                        <img
                          src={recipe.strMealThumb}
                          alt={recipe.strMeal}
                          className="recipe-image"
                          onClick={() => setShowDetails(!showDetails)}
                        />
                        <div className="recipe-content">
                          <h2 className="recipe-title">{recipe.strMeal}</h2>
                          <p className="recipe-category">
                            {recipe.strCategory} • {recipe.strArea}
                          </p>
                          <div className="recipe-tags">
                            {recipe.strTags &&
                              recipe.strTags.split(",").map((tag, i) => (
                                <span key={i} className="tag">
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        </div>
                        <div className="action-buttons"></div>
                        {showDetails && (
                          <div className="recipe-details">
                            <h3>Ingredients:</h3>
                            <ul className="ingredients-list">
                              {getIngredients(recipe).map((ingredient, i) => (
                                <li key={i}>{ingredient}</li>
                              ))}
                            </ul>
                            <h3>Instructions:</h3>
                            <p className="instructions">
                              {recipe.strInstructions}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="card-container">
              {recipes.map((recipe, index) => (
                <div
                  key={recipe.idMeal}
                  className={`recipe-card ${
                    index === recipes.length - 6 ? "top-card" : ""
                  }`}
                >
                  {index === recipes.length - 6 && (
                    <div className="card-inner">
                      <div className="card-front">
                        <img
                          src={recipe.strMealThumb}
                          alt={recipe.strMeal}
                          className="recipe-image"
                          onClick={() => setShowDetails(!showDetails)}
                        />
                        <div className="recipe-content">
                          <h2 className="recipe-title">{recipe.strMeal}</h2>
                          <p className="recipe-category">
                            {recipe.strCategory} • {recipe.strArea}
                          </p>
                          <div className="recipe-tags">
                            {recipe.strTags &&
                              recipe.strTags.split(",").map((tag, i) => (
                                <span key={i} className="tag">
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        </div>
                        <div className="action-buttons"></div>
                        {showDetails && (
                          <div className="recipe-details">
                            <h3>Ingredients:</h3>
                            <ul className="ingredients-list">
                              {getIngredients(recipe).map((ingredient, i) => (
                                <li key={i}>{ingredient}</li>
                              ))}
                            </ul>
                            <h3>Instructions:</h3>
                            <p className="instructions">
                              {recipe.strInstructions}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="card-container">
              {recipes.map((recipe, index) => (
                <div
                  key={recipe.idMeal}
                  className={`recipe-card ${
                    index === recipes.length - 7 ? "top-card" : ""
                  }`}
                >
                  {index === recipes.length - 7 && (
                    <div className="card-inner">
                      <div className="card-front">
                        <img
                          src={recipe.strMealThumb}
                          alt={recipe.strMeal}
                          className="recipe-image"
                          onClick={() => setShowDetails(!showDetails)}
                        />
                        <div className="recipe-content">
                          <h2 className="recipe-title">{recipe.strMeal}</h2>
                          <p className="recipe-category">
                            {recipe.strCategory} • {recipe.strArea}
                          </p>
                          <div className="recipe-tags">
                            {recipe.strTags &&
                              recipe.strTags.split(",").map((tag, i) => (
                                <span key={i} className="tag">
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        </div>
                        <div className="action-buttons"></div>
                        {showDetails && (
                          <div className="recipe-details">
                            <h3>Ingredients:</h3>
                            <ul className="ingredients-list">
                              {getIngredients(recipe).map((ingredient, i) => (
                                <li key={i}>{ingredient}</li>
                              ))}
                            </ul>
                            <h3>Instructions:</h3>
                            <p className="instructions">
                              {recipe.strInstructions}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
