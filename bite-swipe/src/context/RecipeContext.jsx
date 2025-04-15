import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import * as api from '../utils/api.js';
import { recipeService } from '../services/recipeService.js';
import { useAuth } from './AuthContext.jsx';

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
  const [dislikedRecipes, setDislikedRecipes] = useState([]);
  const [superBiteRecipes, setSuperBiteRecipes] = useState([]); // New state for Super Bite recipes
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const initialLoadComplete = useRef(false);
  
  const { currentUser } = useAuth();

  // Load liked and disliked recipes from Firestore when user changes
  useEffect(() => {
    const loadUserPreferences = async () => {
      if (currentUser) {
        try {
          const [likes, dislikes, superBites] = await Promise.all([
            recipeService.getLikedRecipes(currentUser.uid),
            recipeService.getDislikedRecipes(currentUser.uid),
            recipeService.getSuperBiteRecipes(currentUser.uid) // Add super bites
          ]);
          setLikedRecipes(likes.map(like => like.recipeData));
          setDislikedRecipes(dislikes.map(dislike => dislike.recipeData));
          setSuperBiteRecipes(superBites.map(superBite => superBite.recipeData)); // Set super bites
        } catch (err) {
          console.error('Error loading user preferences:', err);
        }
      } else {
        // Reset preferences when user logs out
        setLikedRecipes([]);
        setDislikedRecipes([]);
        setSuperBiteRecipes([]);
      }
    };
    
    loadUserPreferences();
  }, [currentUser]);

  // Memoize the fetchInitialData function
  const fetchInitialData = useCallback(async () => {
    if (initialLoadComplete.current || loading) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Fetch metadata first
      const [categoriesData, areasData, ingredientsData] = await Promise.all([
        api.getAllCategories(),
        api.getAllAreas(),
        api.getAllIngredients()
      ]);
      
      setCategories(categoriesData);
      setAreas(areasData);
      setIngredients(ingredientsData);

      // Then fetch initial recipes
      const initialRecipes = await api.getRandomRecipes(5);
      if (initialRecipes && initialRecipes.length > 0) {
        setRecipes(initialRecipes);
        initialLoadComplete.current = true;
      } else {
        throw new Error('No recipes found');
      }
    } catch (err) {
      console.error('Error fetching initial data:', err);
      setError('Failed to load initial data. Please try again.');
      initialLoadComplete.current = false;
    } finally {
      setLoading(false);
    }
  }, []); // Remove loading from dependencies

  // Call fetchInitialData only once on mount
  useEffect(() => {
    fetchInitialData();
  }, []); // Only run on mount

  // Memoize fetchRandomRecipes
  const fetchRandomRecipes = useCallback(async (count = 5) => {
    if (loading) return;
    
    setLoading(true);
    setError(null);
    try {
      const newRecipes = await api.getRandomRecipes(count);
      if (newRecipes && newRecipes.length > 0) {
        setRecipes(prev => {
          // Only append new recipes if we're running low
          if (prev.length <= 2) {
            return [...prev, ...newRecipes];
          }
          return prev;
        });
      } else {
        throw new Error('No recipes found');
      }
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Failed to fetch recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []); // Remove loading from dependencies

  const searchRecipes = async (name) => {
    if (loading) return;
    
    setLoading(true);
    setError(null);
    try {
      const results = await api.searchRecipesByName(name);
      if (results && results.length > 0) {
        setRecipes(results);
      } else {
        setRecipes([]);
        setError('No recipes found for your search.');
      }
    } catch (err) {
      console.error('Error searching recipes:', err);
      setError('Failed to search recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filterRecipes = async (type, value) => {
    if (loading) return;
    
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
      
      if (results && results.length > 0) {
        setRecipes(results);
      } else {
        setRecipes([]);
        setError(`No recipes found for ${type}: ${value}`);
      }
    } catch (err) {
      console.error('Error filtering recipes:', err);
      setError('Failed to filter recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const likeRecipe = async (recipe) => {
    if (!currentUser) return;
    
    try {
      await recipeService.addLikedRecipe(currentUser.uid, recipe);
      setLikedRecipes(prev => {
        if (!prev.find(r => r.idMeal === recipe.idMeal)) {
          return [...prev, recipe];
        }
        return prev;
      });
    } catch (err) {
      console.error('Error liking recipe:', err);
      setError('Failed to like recipe. Please try again.');
    }
  };

  const unlikeRecipe = async (recipeId) => {
    if (!currentUser) return;
    
    try {
      await recipeService.removeLikedRecipe(currentUser.uid, recipeId);
      setLikedRecipes(prev => prev.filter(recipe => recipe.idMeal !== recipeId));
    } catch (err) {
      console.error('Error unliking recipe:', err);
      setError('Failed to unlike recipe. Please try again.');
    }
  };

  const dislikeRecipe = async (recipe) => {
    if (!currentUser) return;
    
    try {
      await recipeService.addDislikedRecipe(currentUser.uid, recipe);
      setDislikedRecipes(prev => {
        if (!prev.find(r => r.idMeal === recipe.idMeal)) {
          return [...prev, recipe];
        }
        return prev;
      });
    } catch (err) {
      console.error('Error disliking recipe:', err);
      setError('Failed to dislike recipe. Please try again.');
    }
  };

  //added Super Bite features
  const superBiteRecipe = async (recipe) => {
    if (!currentUser) {
      setError('You must be logged in to super bite a recipe!');
      return;
    }

    try {

      if (!isRecipeLiked(recipe.idMeal)) {
        await likeRecipe(recipe);
      }

      await recipeService.addSuperBiteRecipe(currentUser.uid, recipe);

      setSuperBiteRecipes(prev => {
        if (!prev.find(r => r.idMeal === recipe.idMeal)) {
          return [...prev, recipe];
        }
        return prev;
      });
    } catch (err) {
      console.error('Error adding super bite recipe:', err);
      setError('Failed to super bite recipe. Please try again.');
    }
  };

  const removeSuperBiteRecipe = async (recipeId) => {
    if (!currentUser) {
      setError('You must be logged in to remove super bite recipes');
      return;
    }

    try{
      await recipeService.removeSuperBiteRecipe(currentUser.uid, recipeId);
      setSuperBiteRecipes(prev => prev.filter(recipe => recipe.idMeal !== recipeId));
    } catch (err) {
      console.error('Error removing super bite recipe:', err);
      setError('Failed to remove super bite recipe. Please try again.');
    }
  };

  const removeDislike = async (recipeId) => {
    if (!currentUser) return;
    
    try {
      await recipeService.removeDislikedRecipe(currentUser.uid, recipeId);
      setDislikedRecipes(prev => prev.filter(recipe => recipe.idMeal !== recipeId));
    } catch (err) {
      console.error('Error removing dislike:', err);
      setError('Failed to remove dislike. Please try again.');
    }
  };

  const isRecipeLiked = (recipeId) => {
    return likedRecipes.some(recipe => recipe.idMeal === recipeId);
  };

  const isRecipeDisliked = (recipeId) => {
    return dislikedRecipes.some(recipe => recipe.idMeal === recipeId);
  };

  //adding Super Bite portion
  const isRecipeSuperBite = (recipeId) => {
    return superBiteRecipes.some(recipe => recipe.idMeal === recipeId);
  }

  const removeRecipeFromStack = (recipeId) => {
    setRecipes(prev => prev.filter(recipe => recipe.idMeal !== recipeId));
  };

  const value = {
    recipes,
    setRecipes,
    likedRecipes,
    dislikedRecipes,
    superBiteRecipes, //added SuperBite recipe to context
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
    dislikeRecipe,
    removeDislike,
    isRecipeLiked,
    isRecipeDisliked,
    removeRecipeFromStack,
    superBiteRecipe,
    removeSuperBiteRecipe,
    isRecipeSuperBite
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};