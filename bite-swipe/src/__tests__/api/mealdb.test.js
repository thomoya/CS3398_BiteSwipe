import * as api from '../../utils/api';

// Mock fetch globally
global.fetch = jest.fn();

describe('MealDB API Integration', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  describe('getRandomRecipe', () => {
    it('should fetch a random recipe successfully', async () => {
      const mockRecipe = {
        meals: [{
          idMeal: '1',
          strMeal: 'Test Recipe',
          strMealThumb: 'test.jpg',
          strCategory: 'Test Category',
          strArea: 'Test Area'
        }]
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockRecipe)
      });

      const result = await api.getRandomRecipe();
      expect(result).toEqual(mockRecipe.meals);
      expect(fetch).toHaveBeenCalledWith('https://www.themealdb.com/api/json/v1/1/random.php');
    });

    it('should handle API errors gracefully', async () => {
      const mockResponse = {
        ok: false,
        status: 500,
        json: () => Promise.resolve({ meals: null })
      };
      
      global.fetch.mockResolvedValueOnce(mockResponse);

      await expect(api.getRandomRecipe()).rejects.toThrow('API request failed with status unknown');
    });

    it('should handle empty responses', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ meals: null })
      });

      const result = await api.getRandomRecipe();
      expect(result).toEqual([]);
    });
  });

  describe('getRandomRecipes', () => {
    it('should fetch multiple random recipes successfully', async () => {
      const mockRecipes = [
        {
          meals: [{
            idMeal: '1',
            strMeal: 'Recipe 1'
          }]
        },
        {
          meals: [{
            idMeal: '2',
            strMeal: 'Recipe 2'
          }]
        }
      ];

      global.fetch
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockRecipes[0])
        })
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve(mockRecipes[1])
        });

      const result = await api.getRandomRecipes(2);
      expect(result).toHaveLength(2);
      expect(fetch).toHaveBeenCalledTimes(2);
    });

    it('should handle errors in batch fetching', async () => {
      global.fetch
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ meals: [{ idMeal: '1', strMeal: 'Recipe 1' }] })
        })
        .mockRejectedValueOnce(new Error('Network error'));

      await expect(api.getRandomRecipes(2)).rejects.toThrow('Failed to fetch random recipes');
    });
  });

  describe('searchRecipesByName', () => {
    it('should search recipes by name successfully', async () => {
      const mockSearchResults = {
        meals: [
          { idMeal: '1', strMeal: 'Pizza' },
          { idMeal: '2', strMeal: 'Pasta' }
        ]
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockSearchResults)
      });

      const result = await api.searchRecipesByName('pizza');
      expect(result).toEqual(mockSearchResults.meals);
      expect(fetch).toHaveBeenCalledWith('https://www.themealdb.com/api/json/v1/1/search.php?s=pizza');
    });

    it('should handle empty search results', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ meals: null })
      });

      const result = await api.searchRecipesByName('nonexistent');
      expect(result).toEqual([]);
    });
  });

  describe('getAllCategories', () => {
    it('should fetch all categories successfully', async () => {
      const mockCategories = {
        categories: [
          { idCategory: '1', strCategory: 'Italian' },
          { idCategory: '2', strCategory: 'Mexican' }
        ]
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockCategories)
      });

      const result = await api.getAllCategories();
      expect(result).toEqual(mockCategories.categories);
      expect(fetch).toHaveBeenCalledWith('https://www.themealdb.com/api/json/v1/1/categories.php');
    });

    it('should return empty array on error', async () => {
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      const result = await api.getAllCategories();
      expect(result).toEqual([]);
    });
  });

  describe('filterByMainIngredient', () => {
    it('should filter recipes by ingredient successfully', async () => {
      const mockFilteredRecipes = {
        meals: [
          { idMeal: '1', strMeal: 'Chicken Curry' },
          { idMeal: '2', strMeal: 'Chicken Soup' }
        ]
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockFilteredRecipes)
      });

      const result = await api.filterByMainIngredient('chicken');
      expect(result).toEqual(mockFilteredRecipes.meals);
      expect(fetch).toHaveBeenCalledWith('https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken');
    });

    it('should handle empty filter results', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ meals: null })
      });

      const result = await api.filterByMainIngredient('nonexistent');
      expect(result).toEqual([]);
    });
  });
}); 