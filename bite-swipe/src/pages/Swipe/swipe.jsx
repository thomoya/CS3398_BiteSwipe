import MatchAnimation from '../MatchAnimation/matched';
import React, { useState, useEffect } from "react";
import { useSwipeable } from "react-swipeable";
import { useRecipes } from "../../context/RecipeContext";
import "./swipe.css";

export default function Swipe() {
  const {
    recipes,
    loading,
    error,
    areas,
    categories,
    fetchRandomRecipes,
    filterRecipes,
    likeRecipe,
    unlikeRecipe,
    removeRecipeFromStack,
    isRecipeLiked
  } = useRecipes();

  const [showDetails, setShowDetails] = useState(false);
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [swipeDirection, setSwipeDirection] = useState(null);
  const [showMatch, setShowMatch] = useState(false);
  const [matchedRecipe, setMatchedRecipe] = useState(null);
  const [dislikedRecipes, setDislikedRecipes] = useState([]);

  useEffect(() => {
    if (selectedArea || selectedCategory) {
      const filterType = selectedArea ? 'area' : 'category';
      const filterValue = selectedArea || selectedCategory;
      filterRecipes(filterType, filterValue);
    } else {
      fetchRandomRecipes(5);
    }
  }, [selectedArea, selectedCategory]);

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

  const handleLike = (recipe) => {
    const card = document.querySelector(".recipe-card.top-card");
    if (card) {
      card.style.transform = "translateX(150%) rotate(30deg)";
      card.style.transition = "transform 0.5s";

      // Set the matched recipe and show the match animation
      setMatchedRecipe(recipe);

      setTimeout(() => {
        likeRecipe(recipe);
        removeRecipeFromStack(recipe.idMeal);

        setShowMatch(true);

        if (recipes.length <= 2) {
          if (selectedArea || selectedCategory) {
            const filterType = selectedArea ? 'area' : 'category';
            const filterValue = selectedArea || selectedCategory;
            filterRecipes(filterType, filterValue);
          } else {
            fetchRandomRecipes(5);
          }
        }
      }, 500);
    }
  };

  const handleCloseMatch = () => {
    setShowMatch(false);
  };

  const handleViewMatchedRecipe = () => {
    setShowMatch(false);
    setShowDetails(true);
  };

  const handleDislike = (recipe) => {
    const card = document.querySelector(".recipe-card.top-card");
    if (card) {
      card.style.transform = "translateX(-150%) rotate(-30deg)";
      card.style.transition = "transform 0.5s";

      setTimeout(() => {
        unlikeRecipe(recipe.idMeal);
        removeRecipeFromStack(recipe.idMeal);
        setDislikedRecipes([...dislikedRecipes, recipe]); // Add to disliked recipes
        if (recipes.length <= 2) {
          if (selectedArea || selectedCategory) {
            const filterType = selectedArea ? 'area' : 'category';
            const filterValue = selectedArea || selectedCategory;
            filterRecipes(filterType, filterValue);
          } else {
            fetchRandomRecipes(5);
          }
        }
      }, 500);
    }
  };

  const handleGoBack = () => {
    if (dislikedRecipes.length > 0) {
      const lastDisliked = dislikedRecipes.pop();
      setDislikedRecipes([...dislikedRecipes]);
      recipes.push(lastDisliked);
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

  const handleAreaChange = (e) => {
    setSelectedArea(e.target.value);
    setSelectedCategory(""); // Reset category when area changes
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setSelectedArea(""); // Reset area when category changes
  };

  const getValidTags = (tagString) => {
    if (!tagString) return [];
    return tagString.split(',')
      .map(tag => tag.trim())
      .filter(tag => tag && tag !== 'null' && tag !== 'undefined');
  };

  return (
    <div className="swipe-container">
      <div className="filter-container">
        <select 
          value={selectedArea} 
          onChange={handleAreaChange}
          className="filter-select"
        >
          <option value="">All Cuisines</option>
          {areas?.map((area) => (
            <option key={area.strArea} value={area.strArea}>
              {area.strArea}
            </option>
          ))}
        </select>

        <select 
          value={selectedCategory} 
          onChange={handleCategoryChange}
          className="filter-select"
        >
          <option value="">All Categories</option>
          {categories?.map((category) => (
            <option key={category.strCategory} value={category.strCategory}>
              {category.strCategory}
            </option>
          ))}
        </select>
      </div>

      {loading && recipes.length === 0 && (
        <div className="loading-text">Loading recipes...</div>
      )}

      {error && (
        <div className="error-message">
          {error}
          <button onClick={fetchRandomRecipes} className="retry-button">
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
                    <div className="overlay">
                      <div className="recipe-content">
                        <h2 className="recipe-title">{recipe.strMeal}</h2>
                        <p className="recipe-category">
                          {recipe.strCategory} • {recipe.strArea}
                        </p>
                        {/* Only render tags section if there are valid tags */}
                        {getValidTags(recipe.strTags).length > 0 && (
                          <div className="recipe-tags">
                            {getValidTags(recipe.strTags).map((tag, i) => (
                              <span key={i} className="tag">{tag}</span>
                            ))}
                          </div>
                        )}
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
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Move action buttons here */}
      <div className="action-buttons">
        {recipes.length > 0 && (
          <>
            <button
              onClick={() => handleDislike(recipes[recipes.length - 1])}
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
              onClick={() => handleLike(recipes[recipes.length - 1])}
              className={`like-button ${
                isRecipeLiked(recipes[recipes.length - 1].idMeal) ? "liked" : ""
              }`}
              aria-label="Like recipe"
            >
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                strokeWidth="1.5"
                fill={isRecipeLiked(recipes[recipes.length - 1].idMeal) ? "currentColor" : "none"}
                stroke="currentColor"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </>
        )}
        <button
          onClick={handleGoBack}
          className="go-back-button"
          aria-label="Go back to previous recipe"
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            strokeWidth="1.5"
            fill="none"
            stroke="currentColor"
          >
            <polyline points="19 12 5 12"></polyline>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
      </div>

      <MatchAnimation 
        isVisible={showMatch}
        recipe={matchedRecipe}
        onClose={handleCloseMatch}
        onViewRecipe={handleViewMatchedRecipe}
      />

    </div>
  );
}