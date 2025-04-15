const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Utility function to handle API responses
const handleResponse = async (response) => {
  if (!response || !response.ok) {
    throw new Error(`API request failed with status ${response?.status || 'unknown'}`);
  }
  const data = await response.json();
  if (!data.meals) {
    return []; // Return empty array instead of null
  }
  return data.meals;
};

// Utility function to add retry logic
const fetchWithRetry = async (url, retries = 3, delay = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      return await handleResponse(response);
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
};

// API functions
export const getRandomRecipe = async () => {
  try {
    return await fetchWithRetry(`${BASE_URL}/random.php`);
  } catch (error) {
    console.error('Error fetching random recipe:', error);
    throw error;
  }
};

export const getRandomRecipes = async (count) => {
  try {
    const promises = Array(count)
      .fill()
      .map(() => getRandomRecipe());
    const recipes = await Promise.all(promises);
    return recipes.flat().filter(Boolean); // Remove any null/undefined values
  } catch (error) {
    console.error('Error fetching random recipes:', error);
    throw new Error('Failed to fetch random recipes. Please try again.');
  }
};

export const searchRecipesByName = async (name) => {
  return fetchWithRetry(`${BASE_URL}/search.php?s=${encodeURIComponent(name)}`);
};

export const searchRecipesByFirstLetter = async (letter) => {
  return fetchWithRetry(`${BASE_URL}/search.php?f=${encodeURIComponent(letter)}`);
};

export const getRecipeById = async (id) => {
  return fetchWithRetry(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`);
};

export const getAllCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/categories.php`);
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }
    const data = await response.json();
    return data.categories || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
};

export const getAllAreas = async () => {
  try {
    const areas = await fetchWithRetry(`${BASE_URL}/list.php?a=list`);
    return areas || [];
  } catch (error) {
    console.error('Error fetching areas:', error);
    return [];
  }
};

export const getAllIngredients = async () => {
  try {
    const ingredients = await fetchWithRetry(`${BASE_URL}/list.php?i=list`);
    return ingredients || [];
  } catch (error) {
    console.error('Error fetching ingredients:', error);
    return [];
  }
};

export const filterByCategory = async (category) => {
  return fetchWithRetry(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
};

export const filterByArea = async (area) => {
  return fetchWithRetry(`${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`);
};

export const filterByMainIngredient = async (ingredient) => {
  return fetchWithRetry(`${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`);
};

// Enhanced filtering function that can handle both area and category
export const getFilteredRecipes = async (area, category) => {
  try {
    // Case 1: Both area and category selected
    if (area && category) {
      // First get all recipes by area since area (cuisine) typically has fewer results
      const areaRecipes = await filterByArea(area);
      if (!areaRecipes || areaRecipes.length === 0) {
        return [];
      }
      
      // For each recipe in the area, we need to get full details to check category
      const detailedRecipes = await Promise.all(
        areaRecipes.map(async (recipe) => {
          try {
            const fullRecipe = await getRecipeById(recipe.idMeal);
            return fullRecipe && fullRecipe.length > 0 ? fullRecipe[0] : null;
          } catch (error) {
            console.error(`Error fetching details for recipe ${recipe.idMeal}:`, error);
            return null;
          }
        })
      );
      
      // Filter by category and remove any null values
      return detailedRecipes
        .filter(recipe => recipe && recipe.strCategory === category);
    }
    
    // Case 2: Only area selected
    else if (area) {
      const areaRecipes = await filterByArea(area);
      
      // Get full details for each recipe to ensure we have complete data
      const detailedRecipes = await Promise.all(
        areaRecipes.map(async (recipe) => {
          try {
            const fullRecipe = await getRecipeById(recipe.idMeal);
            return fullRecipe && fullRecipe.length > 0 ? fullRecipe[0] : null;
          } catch (error) {
            console.error(`Error fetching details for recipe ${recipe.idMeal}:`, error);
            return null;
          }
        })
      );
      
      return detailedRecipes.filter(recipe => recipe !== null);
    }
    
    // Case 3: Only category selected
    else if (category) {
      const categoryRecipes = await filterByCategory(category);
      
      // Get full details for each recipe
      const detailedRecipes = await Promise.all(
        categoryRecipes.map(async (recipe) => {
          try {
            const fullRecipe = await getRecipeById(recipe.idMeal);
            return fullRecipe && fullRecipe.length > 0 ? fullRecipe[0] : null;
          } catch (error) {
            console.error(`Error fetching details for recipe ${recipe.idMeal}:`, error);
            return null;
          }
        })
      );
      
      return detailedRecipes.filter(recipe => recipe !== null);
    }
    
    // Case 4: No filters selected
    else {
      return getRandomRecipes(5);
    }
  } catch (error) {
    console.error('Error in getFilteredRecipes:', error);
    throw error;
  }
};