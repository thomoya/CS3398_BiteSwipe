import React, { useState, useEffect } from "react";
import { useRecipes } from "../../../context/RecipeContext";
import "./likes.css";

export default function Likes() {
  const { likedRecipes, unlikeRecipe, error } = useRecipes();
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    setFilteredRecipes(likedRecipes);
  }, [likedRecipes]);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredRecipes(likedRecipes);
      setSuggestions([]);
      return;
    }

    const lowercasedSearch = searchTerm.toLowerCase();
    const filtered = likedRecipes.filter(recipe => 
      recipe.strMeal.toLowerCase().includes(lowercasedSearch) ||
      recipe.strCategory.toLowerCase().includes(lowercasedSearch) ||
      recipe.strArea.toLowerCase().includes(lowercasedSearch) ||
      (recipe.strTags && recipe.strTags.toLowerCase().includes(lowercasedSearch))
    );
    
    setFilteredRecipes(filtered);
    
    // Generate suggestions
    const suggestionList = likedRecipes
      .map(recipe => recipe.strMeal)
      .filter(name => name.toLowerCase().includes(lowercasedSearch))
      .slice(0, 5); // Limit to 5 suggestions
    
    setSuggestions(suggestionList);
    setShowSuggestions(suggestionList.length > 0);
  }, [searchTerm, likedRecipes]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(true);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    setShowSuggestions(false);
  };

  const clearSearch = () => {
    setSearchTerm("");
    setShowSuggestions(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setShowSuggestions(false);
    }
  };

  // Handle clicks outside the search container
  useEffect(() => {
    const handleClickOutside = (event) => {
      const searchContainer = document.querySelector('.search-container');
      if (searchContainer && !searchContainer.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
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

  // Open modal with selected recipe details
  const openRecipeModal = (recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
  };

  // Close the modal
  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto'; // Restore scrolling
  };

  // Remove recipe from liked recipes
  const handleRemove = (recipeId, event) => {
    event.stopPropagation(); // Prevent opening modal when removing
    unlikeRecipe(recipeId);
  };

  // Close modal when clicking outside of content
  const handleModalBackdropClick = (event) => {
    if (event.target.classList.contains('modal-backdrop')) {
      closeModal();
    }
  };

  return (
    <div className="likes-page">
      <h1 className="likes-title">Liked Recipes</h1>
      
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
        <>
          <div className="search-container">
            <div className="search-input-wrapper">
              <input
                type="text"
                className="search-input"
                placeholder="Search for a swipe!"
                value={searchTerm}
                onChange={handleSearchChange}
                onFocus={() => setShowSuggestions(suggestions.length > 0)}
                onKeyDown={handleKeyDown}
              />
              {searchTerm && (
                <button className="search-clear-button" onClick={clearSearch}>
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    strokeWidth="1.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              )}
            </div>
            
            {showSuggestions && (
              <ul className="search-suggestions">
                {suggestions.map((suggestion, index) => (
                  <li 
                    key={index} 
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="search-suggestion-item"
                  >
                    {suggestion}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {filteredRecipes.length === 0 ? (
            <div className="no-results-message">
              <p>No recipes match your search.</p>
              <button className="reset-search-button" onClick={clearSearch}>
                Clear Search
              </button>
            </div>
          ) : (
            <div className="likes-grid">
              {filteredRecipes.map((recipe) => (
                <div key={recipe.idMeal} className="liked-recipe-card">
                  <div className="liked-recipe-image-container">
                    <img
                      src={recipe.strMealThumb}
                      alt={recipe.strMeal}
                      className="liked-recipe-image"
                    />
                    <button
                      onClick={(e) => handleRemove(recipe.idMeal, e)}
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
                      className="view-details-button"
                      onClick={() => openRecipeModal(recipe)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Recipe Details Modal */}
      {isModalOpen && selectedRecipe && (
        <div className="modal-backdrop" onClick={handleModalBackdropClick}>
          <div className="recipe-modal">
            <button className="modal-close-button" onClick={closeModal}>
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
            
            <div className="modal-content">
              <div className="modal-recipe-header">
                <img 
                  src={selectedRecipe.strMealThumb} 
                  alt={selectedRecipe.strMeal} 
                  className="modal-recipe-image" 
                />
                <div className="modal-recipe-info">
                  <h2 className="modal-recipe-title">{selectedRecipe.strMeal}</h2>
                  <p className="modal-recipe-category">
                    {selectedRecipe.strCategory} • {selectedRecipe.strArea}
                  </p>
                  <div className="modal-recipe-tags">
                    {selectedRecipe.strTags &&
                      selectedRecipe.strTags.split(",").map((tag, i) => (
                        <span key={i} className="modal-tag">
                          {tag.trim()}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
              
              <div className="modal-recipe-details">
                <div className="modal-ingredients-section">
                  <h3>Ingredients</h3>
                  <ul className="modal-ingredients-list">
                    {getIngredients(selectedRecipe).map((ingredient, i) => (
                      <li key={i}>{ingredient}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="modal-instructions-section">
                  <h3>Instructions</h3>
                  <p className="modal-instructions">{selectedRecipe.strInstructions}</p>
                </div>
                
                {selectedRecipe.strYoutube && (
                  <div className="modal-video-section">
                    <h3>Video Tutorial</h3>
                    <a 
                      href={selectedRecipe.strYoutube} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="modal-video-link"
                    >
                      Watch on YouTube
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}