import React, { createContext, useContext, useState, useEffect } from 'react';
import * as api from '../api';

const RecipeContext = createContext();

// Custom hook to use the recipe context
export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
};

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [likedRecipes, setLikedRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);
  const [ingredients, setIngredients] = useState([]);

  // Load liked recipes from localStorage on mount
  useEffect(() => {
    const savedLikes = localStorage.getItem('likedRecipes');
    if (savedLikes) {
      setLikedRecipes(JSON.parse(savedLikes));
    }
  }, []);

  // Save liked recipes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('likedRecipes', JSON.stringify(likedRecipes));
  }, [likedRecipes]);

  // Fetch initial metadata (categories, areas, ingredients)
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [categoriesData, areasData, ingredientsData] = await Promise.all([
          api.getAllCategories(),
          api.getAllAreas(),
          api.getAllIngredients()
        ]);
        setCategories(categoriesData);
        setAreas(areasData);
        setIngredients(ingredientsData);
      } catch (err) {
        console.error('Error fetching metadata:', err);
      }
    };
    fetchMetadata();
  }, []);

  const fetchRandomRecipes = async (count = 5) => {
    setLoading(true);
    setError(null);
    try {
      const newRecipes = await api.getRandomRecipes(count);
      setRecipes(prevRecipes => [...prevRecipes, ...newRecipes]);
    } catch (err) {
      setError('Failed to fetch recipes. Please try again.');
      console.error('Error fetching recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  const searchRecipes = async (name) => {
    setLoading(true);
    setError(null);
    try {
      const results = await api.searchRecipesByName(name);
      setRecipes(results || []);
    } catch (err) {
      setError('Failed to search recipes. Please try again.');
      console.error('Error searching recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterRecipes = async (type, value) => {
    setLoading(true);
    setError(null);
    try {
      let results;
      switch (type) {
        case 'category':
          results = await api.filterByCategory(value);
          break;
        case 'area':
          results = await api.filterByArea(value);
          break;
        case 'ingredient':
          results = await api.filterByMainIngredient(value);
          break;
        default:
          throw new Error('Invalid filter type');
      }
      setRecipes(results || []);
    } catch (err) {
      setError('Failed to filter recipes. Please try again.');
      console.error('Error filtering recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  const likeRecipe = (recipe) => {
    setLikedRecipes(prev => {
      // Avoid duplicates
      if (!prev.find(r => r.idMeal === recipe.idMeal)) {
        return [...prev, recipe];
      }
      return prev;
    });
  };

  const unlikeRecipe = (recipeId) => {
    setLikedRecipes(prev => prev.filter(recipe => recipe.idMeal !== recipeId));
  };

  const isRecipeLiked = (recipeId) => {
    return likedRecipes.some(recipe => recipe.idMeal === recipeId);
  };

  const removeRecipeFromStack = (recipeId) => {
    setRecipes(prev => prev.filter(recipe => recipe.idMeal !== recipeId));
  };

  const value = {
    recipes,
    likedRecipes,
    loading,
    error,
    categories,
    areas,
    ingredients,
    fetchRandomRecipes,
    searchRecipes,
    filterRecipes,
    likeRecipe,
    unlikeRecipe,
    isRecipeLiked,
    removeRecipeFromStack
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};