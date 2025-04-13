import MatchAnimation from '../../animations/MatchAnimation/matched';
import React, { useState, useEffect, useCallback } from "react";
import { useSwipeable } from "react-swipeable";
import { useRecipes } from "../../../context/RecipeContext";
import "./swipe.css";

export default function Swipe() {
  const {
    recipes,
    setRecipes,
    loading,
    error,
    areas,
    categories,
    fetchRandomRecipes,
    filterRecipes,
    likeRecipe,
    dislikeRecipe,
    removeRecipeFromStack,
    isRecipeLiked,
    isRecipeDisliked,
    superBiteRecipe,
    IsRecipeSuperBited
  } = useRecipes();

  const [showDetails, setShowDetails] = useState(false);
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showMatch, setShowMatch] = useState(false);
  const [matchedRecipe, setMatchedRecipe] = useState(null);
  const [dislikedRecipes, setDislikedRecipes] = useState([]);

  // Memoize the filter function to prevent unnecessary re-renders
  const handleFilter = useCallback(() => {
    if (selectedArea || selectedCategory) {
      const filterType = selectedArea ? 'area' : 'category';
      const filterValue = selectedArea || selectedCategory;
      filterRecipes(filterType, filterValue);
    } else {
      fetchRandomRecipes(5);
    }
  }, [selectedArea, selectedCategory, filterRecipes, fetchRandomRecipes]);

  // Only fetch recipes when filters change
  useEffect(() => {
    handleFilter();
  }, [selectedArea, selectedCategory]);

  const handlers = useSwipeable({
    onSwipeStart: () => {},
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
      const card = document.querySelector(".recipe-card.top-card");
      if (card) {
        card.style.transform = "translateX(-150%) rotate(-30deg)";
        card.style.transition = "transform 0.5s";
        
        if (recipes.length > 0) {
          handleDislike(recipes[recipes.length - 1]);
        }
      }
    },
    onSwipedRight: () => {
      const card = document.querySelector(".recipe-card.top-card");
      if (card) {
        card.style.transform = "translateX(150%) rotate(30deg)";
        card.style.transition = "transform 0.5s";
        
        if (recipes.length > 0) {
          handleLike(recipes[recipes.length - 1]);
        }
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

  const handleLike = useCallback(async (recipe) => {
    if (!recipe) return;
    
    const card = document.querySelector(".recipe-card.top-card");
    if (card) {
      card.style.transform = "translateX(150%) rotate(30deg)";
      card.style.transition = "transform 0.5s";
    }

    // Set matched recipe before the animation starts
    setMatchedRecipe(recipe);
    setShowMatch(true);
    
    // Wait for card animation to complete before removing
    setTimeout(async () => {
      await likeRecipe(recipe);
      removeRecipeFromStack(recipe.idMeal);

      // Only fetch more recipes if we're running low
      if (recipes.length <= 2) {
        handleFilter();
      }
    }, 500);
  }, [recipes.length, likeRecipe, removeRecipeFromStack, handleFilter]);

  const handleDislike = useCallback(async (recipe) => {
    if (!recipe) return;
    
    const card = document.querySelector(".recipe-card.top-card");
    if (card) {
      card.style.transform = "translateX(-150%) rotate(-30deg)";
      card.style.transition = "transform 0.5s";
    }

    // Wait for card animation to complete before removing
    setTimeout(async () => {
      await dislikeRecipe(recipe);
      removeRecipeFromStack(recipe.idMeal);
      setDislikedRecipes(prev => [...prev, recipe]);

      // Only fetch more recipes if we're running low
      if (recipes.length <= 2) {
        handleFilter();
      }
    }, 500);
  }, [recipes.length, dislikeRecipe, removeRecipeFromStack, handleFilter]);

  // New handler for super likes
  const handleSuperBite = useCallback(async (recipe) => {
    if (!recipe || !superBiteRecipe) return;
    
    try {
      // First like the recipe if it's not already liked
      if (!isRecipeLiked(recipe.idMeal)) {
        await likeRecipe(recipe);
      }
      
      // Then super like it
      await superBiteRecipe(recipe);
      
      // Show feedback to the user (optional)
      console.log('Recipe super bited!', recipe.strMeal);
    } catch (error) {
      console.error('Error super-biting recipe:', error);
    }
  }, [likeRecipe, superBiteRecipe, isRecipeLiked]);


  const handleCloseMatch = useCallback(() => {
    setShowMatch(false);
    setMatchedRecipe(null);
  }, []);

  const handleViewMatchedRecipe = () => {
    setShowMatch(false);
    setShowDetails(true);
  };

  const handleGoBack = useCallback(() => {
    if (dislikedRecipes.length === 0) return;
    
    const lastDisliked = dislikedRecipes[dislikedRecipes.length - 1];
    setDislikedRecipes(prev => prev.slice(0, -1));
    setRecipes(prev => [lastDisliked, ...prev]);
  }, [dislikedRecipes, setRecipes]);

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

  const currentRecipe = recipes[recipes.length - 1];

  if (loading && recipes.length === 0) {
    return <div className="loading">Loading recipes...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="swipe-container" data-testid="swipe-container">
      <div className="filter-container">
        <select 
          value={selectedArea} 
          onChange={handleAreaChange}
          className="filter-select"
          data-testid="area-select"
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
          data-testid="category-select"
        >
          <option value="">All Categories</option>
          {categories?.map((category) => (
            <option key={category.strCategory} value={category.strCategory}>
              {category.strCategory}
            </option>
          ))}
        </select>
      </div>

      <div className="card-container">
        {recipes.map((recipe, index) => (
          <div
            key={recipe.idMeal}
            className={`recipe-card ${
              index === recipes.length - 1 ? "top-card" : ""
            }`}
            data-testid="recipe-card"
          >
            {index === recipes.length - 1 && (
              <div {...handlers} className="swipeable-wrapper">
                <div className="card-inner">
                  <div className="card-front">
                    <img
                      src={recipe.strMealThumb}
                      alt={recipe.strMeal}
                      className="recipe-image"
                      data-testid="recipe-image"
                      onClick={() => setShowDetails(!showDetails)}
                    />
                    <div className="overlay">
                      <div className="recipe-content">
                        <h2 className="recipe-title" data-testid="recipe-title">{recipe.strMeal}</h2>
                        <p className="recipe-category">
                          {recipe.strCategory} • {recipe.strArea}
                        </p>
                        {getValidTags(recipe.strTags).length > 0 && (
                          <div className="recipe-tags">
                            {getValidTags(recipe.strTags).map((tag, index) => (
                              <span key={index} className="tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  {showDetails && (
                    <div className="card-back">
                      <div className="recipe-details" data-testid="recipe-details">
                        <h2>{recipe.strMeal}</h2>
                        <h3>Ingredients:</h3>
                        <ul>
                          {getIngredients(recipe).map((ingredient, index) => (
                            <li key={index} data-testid="recipe-ingredient">
                              {ingredient}
                            </li>
                          ))}
                        </ul>
                        <h3>Instructions:</h3>
                        <p>{recipe.strInstructions}</p>
                        {recipe.strYoutube && (
                          <a
                            href={recipe.strYoutube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="youtube-link"
                          >
                            Watch on YouTube
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Action buttons */}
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
            <button
              onClick={handleGoBack}
              className="go-back-button"
              aria-label="Go back to previous recipe"
              disabled={dislikedRecipes.length === 0}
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
          </>
        )}
      </div>

      {showMatch && matchedRecipe && (
        <MatchAnimation
          recipe={matchedRecipe}
          onClose={handleCloseMatch}
          onViewRecipe={handleViewMatchedRecipe}
          onSuperBite={handleSuperBite}
          data-testid="match-animation"
        />
      )}
    </div>
  );
}