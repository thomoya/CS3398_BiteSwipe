# Swipe Component Tests

This directory contains unit tests for the Swipe component, which handles the core recipe swiping functionality in the Bite Swipe application.

## Test Structure

The tests are organized into two main sections:

1. **Basic Component Tests**
   - Rendering tests
   - State handling tests
   - UI element presence tests

2. **Interaction Tests**
   - Like/Dislike functionality
   - Button click handlers
   - Empty state handling

## Test Coverage

### Component Rendering
- ✓ Recipe card renders with correct information
- ✓ Like and dislike buttons are present
- ✓ Loading state displays correctly
- ✓ Error state displays correctly
- ✓ Empty state (no recipes) handled properly

### User Interactions
- ✓ Like button triggers correct actions
- ✓ Dislike button triggers correct actions
- ✓ Proper handling when no recipes are available

## Mock Implementation

### RecipeContext Mock
```javascript
const mockUseRecipes = {
  recipes: [mockRecipe],
  setRecipes: jest.fn(),
  loading: false,
  error: null,
  areas: [{ strArea: 'Italian' }, { strArea: 'Mexican' }],
  categories: [{ strCategory: 'Italian' }, { strCategory: 'Mexican' }],
  fetchRandomRecipes: jest.fn(),
  filterRecipes: jest.fn(),
  likeRecipe: jest.fn(),
  dislikeRecipe: jest.fn(),
  removeRecipeFromStack: jest.fn(),
  isRecipeLiked: jest.fn().mockReturnValue(false),
  isRecipeDisliked: jest.fn().mockReturnValue(false)
};
```

### Recipe Mock Data
```javascript
const mockRecipe = {
  idMeal: '1',
  strMeal: 'Pizza',
  strMealThumb: 'pizza.jpg',
  strCategory: 'Italian',
  strArea: 'Italian',
  strIngredient1: 'Dough',
  strMeasure1: '2 cups',
  strIngredient2: 'Tomato Sauce',
  strMeasure2: '1 cup'
};
```

### React-Swipeable Mock
```javascript
jest.mock('react-swipeable', () => ({
  useSwipeable: () => ({
    ref: jest.fn(),
    onSwipeStart: jest.fn(),
    onSwiping: jest.fn(),
    onSwipedLeft: jest.fn(),
    onSwipedRight: jest.fn(),
    onSwipeCancel: jest.fn(),
    preventDefaultTouchmoveEvent: true,
    trackMouse: true
  })
}));
```

### MatchAnimation Mock
```javascript
jest.mock('../../pages/animations/MatchAnimation/matched', () => {
  return function DummyMatchAnimation({ onClose }) {
    return <div data-testid="match-animation" onClick={onClose}>Match Animation</div>;
  };
});
```

## Running the Tests

To run these tests specifically:
```bash
npm test src/__tests__/swipe/swipe.test.jsx
```

To run with coverage:
```bash
npm test src/__tests__/swipe/swipe.test.jsx --coverage
```

## Test Utilities Used

- **@testing-library/react**: For rendering components and simulating user interactions
- **@testing-library/jest-dom**: For enhanced DOM element assertions
- **jest**: For test running and mocking

## Common Test Patterns

### Testing Loading State
```javascript
test('should render loading state when loading', () => {
  useRecipes.mockReturnValue({ 
    ...mockUseRecipes, 
    loading: true,
    recipes: [] 
  });
  const { getByText } = render(<Swipe />);
  expect(getByText('Loading recipes...')).toBeInTheDocument();
});
```

### Testing Error State
```javascript
test('should render error state when there is an error', () => {
  useRecipes.mockReturnValue({ 
    ...mockUseRecipes, 
    error: 'Failed to load recipes',
    recipes: [] 
  });
  const { getByText } = render(<Swipe />);
  expect(getByText('Failed to load recipes')).toBeInTheDocument();
});
```

## Future Test Considerations

1. **Gesture Testing**
   - Add tests for swipe gestures using touch events
   - Test swipe animations and transitions
   - Test gesture sensitivity and thresholds

2. **State Management**
   - Test recipe stack management
   - Test filter state persistence
   - Test recipe history tracking

3. **Edge Cases**
   - Network failure scenarios
   - Slow connection handling
   - Invalid recipe data handling

4. **Accessibility**
   - Keyboard navigation tests
   - Screen reader compatibility
   - ARIA attribute verification 