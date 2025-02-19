import React, { useState, useEffect } from "react";
import { useSwipeable } from "react-swipeable";
import "./swipe.css";

export default function Swipe() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState(null);

  const handlers = useSwipeable({
    onSwipeStart: () => {
      setSwipeDirection(null);
    },
    onSwiping: (eventData) => {
      const card = document.querySelector(".recipe-card.top-card");
      if (card) {
        card.style.transform = `translateX(${eventData.deltaX}px) rotate(${
          eventData.deltaX * 0.1
        }deg)`;
        card.style.transition = "none";
      }
    },
    onSwipedLeft: () => {
      setSwipeDirection("left");
      const card = document.querySelector(".recipe-card.top-card");
      if (card) {
        card.style.transform = "translateX(-150%) rotate(-30deg)";
        card.style.transition = "transform 0.5s";
      }
      if (recipes.length > 0) {
        handleDislike(recipes[recipes.length - 1]);
      }
    },
    onSwipedRight: () => {
      setSwipeDirection("right");
      const card = document.querySelector(".recipe-card.top-card");
      if (card) {
        card.style.transform = "translateX(150%) rotate(30deg)";
        card.style.transition = "transform 0.5s";
      }
      if (recipes.length > 0) {
        handleLike(recipes[recipes.length - 1]);
      }
    },
    onSwipeCancel: () => {
      const card = document.querySelector(".recipe-card.top-card");
      if (card) {
        card.style.transform = "translateX(0) rotate(0)";
        card.style.transition = "transform 0.5s";
      }
    },
    preventDefaultTouchmoveEvent: true,
    trackMouse: true,
  });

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

  const handleLike = (recipe) => {
    const card = document.querySelector(".recipe-card.top-card");
    if (card) {
      card.style.transform = "translateX(150%) rotate(30deg)";
      card.style.transition = "transform 0.5s";

      setTimeout(() => {
        setRecipes((prevRecipes) =>
          prevRecipes.filter((r) => r.idMeal !== recipe.idMeal)
        );
        if (recipes.length <= 2) fetchRecipes();
      }, 500);
    }
  };

  const handleDislike = (recipe) => {
    const card = document.querySelector(".recipe-card.top-card");
    if (card) {
      card.style.transform = "translateX(-150%) rotate(-30deg)";
      card.style.transition = "transform 0.5s";

      setTimeout(() => {
        setRecipes((prevRecipes) =>
          prevRecipes.filter((r) => r.idMeal !== recipe.idMeal)
        );
        if (recipes.length <= 2) fetchRecipes();
      }, 500);
    }
  };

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

      <div className="card-container">
        {recipes.map((recipe, index) => (
          <div
            key={recipe.idMeal}
            className={`recipe-card ${
              index === recipes.length - 1 ? "top-card" : ""
            }`}
          >
            {index === recipes.length - 1 && (
              <div {...handlers} className="swipeable-wrapper">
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
                    <div className="action-buttons">
                      <button
                        onClick={() => handleDislike(recipe)}
                        className="dislike-button"
                        aria-label="Dislike recipe"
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
                      <button
                        onClick={() => handleLike(recipe)}
                        className="like-button"
                        aria-label="Like recipe"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width="24"
                          height="24"
                          strokeWidth="1.5"
                          fill="none"
                          stroke="currentColor"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                      </button>
                    </div>
                    {showDetails && (
                      <div className="recipe-details">
                        <h3>Ingredients:</h3>
                        <ul className="ingredients-list">
                          {getIngredients(recipe).map((ingredient, i) => (
                            <li key={i}>{ingredient}</li>
                          ))}
                        </ul>
                        <h3>Instructions:</h3>
                        <p className="instructions">{recipe.strInstructions}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
