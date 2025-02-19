const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Utility function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    throw new Error('API request failed');
  }
  const data = await response.json();
  return data.meals;
};

// API functions
export const getRandomRecipe = async () => {
  const response = await fetch(`${BASE_URL}/random.php`);
  return handleResponse(response);
};

export const getRandomRecipes = async (count) => {
  const promises = Array(count)
    .fill()
    .map(() => getRandomRecipe());
  const recipes = await Promise.all(promises);
  return recipes.flat(); // Flatten because each getRandomRecipe returns an array
};

export const searchRecipesByName = async (name) => {
  const response = await fetch(`${BASE_URL}/search.php?s=${name}`);
  return handleResponse(response);
};

export const searchRecipesByFirstLetter = async (letter) => {
  const response = await fetch(`${BASE_URL}/search.php?f=${letter}`);
  return handleResponse(response);
};

export const getRecipeById = async (id) => {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  return handleResponse(response);
};

export const getAllCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories.php`);
  const data = await response.json();
  return data.categories;
};

export const getAllAreas = async () => {
  const response = await fetch(`${BASE_URL}/list.php?a=list`);
  return handleResponse(response);
};

export const getAllIngredients = async () => {
  const response = await fetch(`${BASE_URL}/list.php?i=list`);
  return handleResponse(response);
};

export const filterByCategory = async (category) => {
  const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
  return handleResponse(response);
};

export const filterByArea = async (area) => {
  const response = await fetch(`${BASE_URL}/filter.php?a=${area}`);
  return handleResponse(response);
};

export const filterByMainIngredient = async (ingredient) => {
  const response = await fetch(`${BASE_URL}/filter.php?i=${ingredient}`);
  return handleResponse(response);
};