import MatchAnimation from "../../animations/MatchAnimation/matched";
import React, { useState, useEffect, useCallback } from "react";
import { useSwipeable } from "react-swipeable";
import { useRecipes } from "../../../context/RecipeContext";
import * as api from "../../../utils/api";
import "./swipe.css";
import { getRecipesRankedByPantry } from "../../../utils/Swipe/getRecipesRankedByPantry";
import { useAuth } from "../../../context/AuthContext";

export default function Swipe() {
  const {
    recipes,
    setRecipes,
    loading,
    error,
    areas,
    categories,
    likeRecipe,
    dislikeRecipe,
    removeRecipeFromStack,
    isRecipeLiked,
    superBiteRecipe,
    //isRecipeDisliked,
    //fetchRandomRecipes,
    //IsRecipeSuperBite  - all unused variables
  } = useRecipes();

  const [showDetails, setShowDetails] = useState(false);
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [myIngredientsActive, setMyIngredientsActive] = useState(false);
  const [showMatch, setShowMatch] = useState(false);
  const [matchedRecipe, setMatchedRecipe] = useState(null);
  const [localDislikedRecipes, setLocalDislikedRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showAreaFilters, setShowAreaFilters] = useState(false);
  const [showCategoryFilters, setShowCategoryFilters] = useState(false);
  const [showFilterMessage, setShowFilterMessage] = useState(false);
  const { currentUser } = useAuth();

  const handleMyIngredientsClick = async () => {
    if (!currentUser) return;

    // Toggle the active state
    const newActiveState = !myIngredientsActive;
    setMyIngredientsActive(newActiveState);

    setIsLoading(true);
    try {
      if (newActiveState) {
        // Activate My Ingredients filter
        const rankedRecipes = await getRecipesRankedByPantry(currentUser.uid);
        setRecipes(rankedRecipes);
      } else {
        // Deactivate My Ingredients filter - fetch regular recipes
        await fetchFilteredRecipes();
      }
    } catch (err) {
      console.error("Failed to fetch recipes by pantry:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to fetch filtered recipes
  const fetchFilteredRecipes = useCallback(async () => {
    setIsLoading(true);
    try {
      // Use the new enhanced filtering function
      const filteredRecipes = await api.getFilteredRecipes(
        selectedArea,
        selectedCategory
      );

      if (filteredRecipes && filteredRecipes.length > 0) {
        setRecipes(filteredRecipes);
      } else {
        // If no recipes found with the filters, get random ones and show a message
        const randomRecipes = await api.getRandomRecipes(5);
        setRecipes(randomRecipes);

        // Show an informative message if filters were applied but no results found
        if (selectedArea || selectedCategory) {
          console.log(
            `No recipes found for the selected filters: ${selectedArea || ""} ${
              selectedCategory || ""
            }`
          );
          // You could add a toast or alert here to inform the user
        }
      }
    } catch (error) {
      console.error("Error fetching filtered recipes:", error);
      // On error, fall back to random recipes
      try {
        const randomRecipes = await api.getRandomRecipes(5);
        setRecipes(randomRecipes);
      } catch (fallbackError) {
        console.error("Fallback error:", fallbackError);
      }
    } finally {
      setIsLoading(false);
    }
  }, [selectedArea, selectedCategory, setRecipes]);

  // Fetch recipes when filters change
  useEffect(() => {
    // Only fetch with area/category filters if My Ingredients is not active
    if (!myIngredientsActive) {
      fetchFilteredRecipes();
    }
  }, [
    selectedArea,
    selectedCategory,
    fetchFilteredRecipes,
    myIngredientsActive,
  ]);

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

  const handleLike = (recipe) => {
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
    setTimeout(() => {
      likeRecipe(recipe);
      removeRecipeFromStack(recipe.idMeal);

      // Only fetch more recipes if we're running low
      if (recipes.length <= 2) {
        if (myIngredientsActive) {
          handleMyIngredientsClick();
        } else {
          fetchFilteredRecipes();
        }
      }
    }, 500);
  };

  const handleDislike = (recipe) => {
    if (!recipe) return;

    const card = document.querySelector(".recipe-card.top-card");
    if (card) {
      card.style.transform = "translateX(-150%) rotate(-30deg)";
      card.style.transition = "transform 0.5s";
    }

    // Wait for card animation to complete before removing
    setTimeout(() => {
      dislikeRecipe(recipe);
      removeRecipeFromStack(recipe.idMeal);

      // Store in local disliked state for back button functionality
      setLocalDislikedRecipes((prev) => [recipe, ...prev]);

      // Only fetch more recipes if we're running low
      if (recipes.length <= 2) {
        if (myIngredientsActive) {
          handleMyIngredientsClick();
        } else {
          fetchFilteredRecipes();
        }
      }
    }, 500);
  };

  // New handler for super likes
  const handleSuperBite = useCallback(
    async (recipe) => {
      if (!recipe || !superBiteRecipe) return;

      try {
        // First like the recipe if it's not already liked
        if (!isRecipeLiked(recipe.idMeal)) {
          await likeRecipe(recipe);
        }

        // Then super like it
        await superBiteRecipe(recipe);

        // Show feedback to the user (optional)
        console.log("Recipe super bited!", recipe.strMeal);
      } catch (error) {
        console.error("Error super-biting recipe:", error);
      }
    },
    [likeRecipe, superBiteRecipe, isRecipeLiked]
  );

  const handleCloseMatch = useCallback(() => {
    setShowMatch(false);
    setMatchedRecipe(null);
  }, []);

  const handleViewMatchedRecipe = () => {
    setShowMatch(false);
    setShowDetails(true);
  };

  const handleGoBack = () => {
    if (localDislikedRecipes.length === 0) return;

    const lastDisliked = localDislikedRecipes[0];
    setLocalDislikedRecipes((prev) => prev.slice(1));
    setRecipes((prev) => [...prev, lastDisliked]);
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

  const handleAreaSelect = (area) => {
    // Turn off the filter message when actively selecting filters
    setShowFilterMessage(false);

    // If My Ingredients is active, turn it off when selecting area filter
    if (myIngredientsActive) {
      setMyIngredientsActive(false);
    }

    if (selectedArea === area) {
      // If clicking the same area, deselect it
      setSelectedArea("");
    } else {
      // Otherwise select the new area
      setSelectedArea(area);
    }
    setShowAreaFilters(false);
  };

  const handleCategorySelect = (category) => {
    // Turn off the filter message when actively selecting filters
    setShowFilterMessage(false);

    // If My Ingredients is active, turn it off when selecting category filter
    if (myIngredientsActive) {
      setMyIngredientsActive(false);
    }

    if (selectedCategory === category) {
      // If clicking the same category, deselect it
      setSelectedCategory("");
    } else {
      // Otherwise select the new category
      setSelectedCategory(category);
    }
    setShowCategoryFilters(false);
  };

  const handleResetFilters = () => {
    setSelectedArea("");
    setSelectedCategory("");
    setMyIngredientsActive(false);
    // Hide the message when resetting filters
    setShowFilterMessage(false);
    // Fetch random recipes when resetting filters
    fetchFilteredRecipes();
  };

  const handleToggleAreaFilters = () => {
    setShowAreaFilters(!showAreaFilters);
    if (showCategoryFilters) {
      setShowCategoryFilters(false);
    }

    // Only show the message when opening filters and no filters are selected
    if (
      !showAreaFilters &&
      !selectedArea &&
      !selectedCategory &&
      !myIngredientsActive
    ) {
      setShowFilterMessage(true);
    } else {
      setShowFilterMessage(false);
    }
  };

  const handleToggleCategoryFilters = () => {
    setShowCategoryFilters(!showCategoryFilters);
    if (showAreaFilters) {
      setShowAreaFilters(false);
    }

    // Only show the message when opening filters and no filters are selected
    if (
      !showCategoryFilters &&
      !selectedArea &&
      !selectedCategory &&
      !myIngredientsActive
    ) {
      setShowFilterMessage(true);
    } else {
      setShowFilterMessage(false);
    }
  };

  const getValidTags = (tagString) => {
    if (!tagString) return [];
    return tagString
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag && tag !== "null" && tag !== "undefined");
  };

  // Combined loading state
  const isLoadingState = loading || isLoading;

  if (isLoadingState && recipes.length === 0) {
    return <div className="loading">Loading recipes...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  // Get popular cuisine areas for quicker selection
  const popularAreas = [
    "Italian",
    "French",
    "Chinese",
    "Indian",
    "Mexican",
    "Thai",
  ];
  const popularCategories = [
    "Breakfast",
    "Dessert",
    "Pasta",
    "Seafood",
    "Chicken",
    "Vegetarian",
  ];

  return (
    <div className="swipe-container">
      <div className="filter-summary">
        {selectedArea || selectedCategory || myIngredientsActive ? (
          <div className="active-filters">
            {selectedArea && (
              <div className="filter-chip">
                <span>Cuisine: {selectedArea}</span>
                <button
                  className="remove-filter"
                  onClick={() => {
                    setSelectedArea("");
                    setShowFilterMessage(false);
                  }}
                  aria-label={`Remove ${selectedArea} filter`}
                >
                  ×
                </button>
              </div>
            )}

            {selectedCategory && (
              <div className="filter-chip">
                <span>Category: {selectedCategory}</span>
                <button
                  className="remove-filter"
                  onClick={() => {
                    setSelectedCategory("");
                    setShowFilterMessage(false);
                  }}
                  aria-label={`Remove ${selectedCategory} filter`}
                >
                  ×
                </button>
              </div>
            )}

            {myIngredientsActive && (
              <div className="filter-chip">
                <span>My Ingredients</span>
                <button
                  className="remove-filter"
                  onClick={() => {
                    setMyIngredientsActive(false);
                    fetchFilteredRecipes();
                    setShowFilterMessage(false);
                  }}
                  aria-label="Remove My Ingredients filter"
                >
                  ×
                </button>
              </div>
            )}

            <button
              className="reset-filters"
              onClick={handleResetFilters}
              aria-label="Reset all filters"
            >
              Reset All
            </button>
          </div>
        ) : (
          showFilterMessage && (
            <div className="no-filters">
              <p>
                No filters applied. Select cuisine, food category, or use My
                Ingredients.
              </p>
            </div>
          )
        )}
      </div>

      <div className="filter-buttons">
        <button
          className={`filter-toggle ${selectedArea ? "active" : ""}`}
          onClick={handleToggleAreaFilters}
          disabled={isLoadingState}
        >
          {selectedArea ? `Cuisine: ${selectedArea}` : "Select Cuisine"}
          <span className="toggle-icon">{showAreaFilters ? "▲" : "▼"}</span>
        </button>

        <button
          className={`filter-toggle ${selectedCategory ? "active" : ""}`}
          onClick={handleToggleCategoryFilters}
          disabled={isLoadingState}
        >
          {selectedCategory
            ? `Category: ${selectedCategory}`
            : "Select Category"}
          <span className="toggle-icon">{showCategoryFilters ? "▲" : "▼"}</span>
        </button>
        <button
          className={`filter-toggle ${myIngredientsActive ? "active" : ""}`}
          onClick={handleMyIngredientsClick}
          disabled={isLoadingState}
        >
          My Ingredients
        </button>
      </div>

      {showAreaFilters && (
        <div className="filter-dropdown">
          <div className="popular-filters">
            <h4>Popular Cuisines</h4>
            <div className="filter-chips">
              {popularAreas.map((area) => (
                <button
                  key={area}
                  className={`filter-option ${
                    selectedArea === area ? "selected" : ""
                  }`}
                  onClick={() => handleAreaSelect(area)}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          <div className="all-filters">
            <h4>All Cuisines</h4>
            <div className="filter-chips">
              {areas?.map((area) => (
                <button
                  key={area.strArea}
                  className={`filter-option ${
                    selectedArea === area.strArea ? "selected" : ""
                  }`}
                  onClick={() => handleAreaSelect(area.strArea)}
                >
                  {area.strArea}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {showCategoryFilters && (
        <div className="filter-dropdown">
          <div className="popular-filters">
            <h4>Popular Categories</h4>
            <div className="filter-chips">
              {popularCategories.map((category) => (
                <button
                  key={category}
                  className={`filter-option ${
                    selectedCategory === category ? "selected" : ""
                  }`}
                  onClick={() => handleCategorySelect(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="all-filters">
            <h4>All Categories</h4>
            <div className="filter-chips">
              {categories?.map((category) => (
                <button
                  key={category.strCategory}
                  className={`filter-option ${
                    selectedCategory === category.strCategory ? "selected" : ""
                  }`}
                  onClick={() => handleCategorySelect(category.strCategory)}
                >
                  {category.strCategory}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="card-container">
        {recipes.length > 0 ? (
          recipes.map(
            (recipe, index) =>
              index === recipes.length - 1 && (
                <div key={recipe.idMeal} className="recipe-card top-card">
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
                            {getValidTags(recipe.strTags).length > 0 && (
                              <div className="recipe-tags">
                                {getValidTags(recipe.strTags).map(
                                  (tag, index) => (
                                    <span key={index} className="tag">
                                      {tag}
                                    </span>
                                  )
                                )}
                              </div>
                            )}
                            <p className="recipe-category">
                              {recipe.strCategory}{" "}
                              {recipe.strArea && `• ${recipe.strArea}`}
                            </p>
                          </div>
                        </div>
                      </div>
                      {showDetails && (
                        <div className="card-back">
                          <div className="recipe-details">
                            <h2>{recipe.strMeal}</h2>
                            <h3>Ingredients:</h3>
                            <ul className="ingredients-list">
                              {getIngredients(recipe).map(
                                (ingredient, index) => (
                                  <li key={index}>{ingredient}</li>
                                )
                              )}
                            </ul>
                            <h3>Instructions:</h3>
                            <p className="instructions">
                              {recipe.strInstructions}
                            </p>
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
                </div>
              )
          )
        ) : (
          <div className="empty-state">
            <p>
              No recipes found. Try adjusting your filters or swipe to see more.
            </p>
          </div>
        )}

        {/* Show a preview of the next card if available */}
        {recipes.length > 1 && (
          <div className="preview-card" style={{ zIndex: 1 }}>
            <img
              src={recipes[recipes.length - 2].strMealThumb}
              alt={recipes[recipes.length - 2].strMeal}
              className="preview-image"
            />
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="action-buttons">
        {recipes.length > 0 && (
          <>
            <button
              onClick={() => handleDislike(recipes[recipes.length - 1])}
              className="dislike-button"
              aria-label="Dislike recipe"
              disabled={isLoadingState}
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
              disabled={isLoadingState}
            >
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                strokeWidth="1.5"
                fill={
                  isRecipeLiked(recipes[recipes.length - 1].idMeal)
                    ? "currentColor"
                    : "none"
                }
                stroke="currentColor"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
            <button
              onClick={handleGoBack}
              className="go-back-button"
              aria-label="Go back to previous recipe"
              disabled={localDislikedRecipes.length === 0 || isLoadingState}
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
