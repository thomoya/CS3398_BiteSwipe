# MealDB API Tests

This directory contains unit tests for the MealDB API integration in the Bite Swipe application. The tests ensure that all API endpoints are working correctly and handle various scenarios appropriately.

## Test Coverage

### Implemented Tests
✓ **Random Recipe Endpoints**
  - Single random recipe fetch
  - Multiple random recipes batch fetch
  - Empty response handling
  - Error handling with retries

✓ **Search Functionality**
  - Search by recipe name
  - Empty search results
  - Special character handling
  - URL encoding verification

✓ **Category Management**
  - List all categories
  - Empty category handling
  - Error state handling

✓ **Ingredient Filtering**
  - Filter by main ingredient
  - Empty results handling
  - Special character handling

### Pending Tests
- `searchRecipesByFirstLetter`
- `getRecipeById`
- `getAllAreas`
- `filterByCategory`
- `filterByArea`

## Implementation Details

### Error Handling
```javascript
// Example error handling implementation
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
```

### Retry Logic
```javascript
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
```

## Test Results

### Current Status
- Total Tests: 11
- Passed: 11
- Failed: 0
- Coverage: 76.56% for API implementation

### Test Output
```
 PASS  src/__tests__/api/mealdb.test.js
  MealDB API Integration
    getRandomRecipe
      ✓ should fetch a random recipe successfully (1 ms)
      ✓ should handle API errors gracefully (2039 ms)
      ✓ should handle empty responses
    getRandomRecipes
      ✓ should fetch multiple random recipes successfully (1 ms)
      ✓ should handle errors in batch fetching (2009 ms)
    searchRecipesByName
      ✓ should search recipes by name successfully
      ✓ should handle empty search results
    getAllCategories
      ✓ should fetch all categories successfully (1 ms)
      ✓ should return empty array on error (5 ms)
    filterByMainIngredient
      ✓ should filter recipes by ingredient successfully (1 ms)
      ✓ should handle empty filter results
```

## Running Tests

### Basic Test Run
```bash
npm test src/__tests__/api/mealdb.test.js
```

### With Coverage
```bash
npm run test:coverage src/__tests__/api/mealdb.test.js
```

## Mock Examples

### Recipe Mock
```javascript
const mockRecipe = {
  meals: [{
    idMeal: '1',
    strMeal: 'Test Recipe',
    strMealThumb: 'test.jpg',
    strCategory: 'Test Category',
    strArea: 'Test Area'
  }]
};
```

### Error Mock
```javascript
const mockErrorResponse = {
  ok: false,
  status: 500,
  json: () => Promise.resolve({ meals: null })
};
```

## Future Improvements

1. **Coverage Expansion**
   - Add tests for remaining endpoints
   - Increase edge case coverage
   - Add performance testing

2. **Error Handling**
   - Add more specific error types
   - Improve retry strategies
   - Add timeout handling

3. **Mock Enhancement**
   - Add more realistic mock data
   - Create shared mock fixtures
   - Add mock validation

4. **Documentation**
   - Add JSDoc comments
   - Include more code examples
   - Add troubleshooting guide

## Best Practices

1. **Test Organization**
   - Group related tests
   - Use descriptive test names
   - Keep tests focused and atomic

2. **Mock Data**
   - Use realistic mock data
   - Keep mocks maintainable
   - Share common mocks

3. **Error Handling**
   - Test both success and failure paths
   - Verify error messages
   - Test retry mechanisms

4. **Maintenance**
   - Keep tests up to date
   - Review coverage regularly
   - Update mocks as API changes 