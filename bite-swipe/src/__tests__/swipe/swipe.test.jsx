import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { useRecipes } from '../../context/RecipeContext';
import Swipe from '../../pages/features/Swipe/swipe';

// Mock the RecipeContext
jest.mock('../../context/RecipeContext', () => ({
  useRecipes: jest.fn()
}));

// Mock react-swipeable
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

// Mock MatchAnimation component
jest.mock('../../pages/animations/MatchAnimation/matched', () => {
  return function DummyMatchAnimation({ onClose }) {
    return <div data-testid="match-animation" onClick={onClose}>Match Animation</div>;
  };
});

describe('Swipe Component', () => {
  const mockRecipes = [
    {
      idMeal: '1',
      strMeal: 'Pizza',
      strMealThumb: 'pizza.jpg',
      strCategory: 'Italian',
      strArea: 'Italian',
      strIngredient1: 'Dough',
      strMeasure1: '2 cups',
      strIngredient2: 'Tomato Sauce',
      strMeasure2: '1 cup'
    }
  ];

  const mockUseRecipes = {
    recipes: mockRecipes,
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

  beforeEach(() => {
    useRecipes.mockReturnValue(mockUseRecipes);
    jest.clearAllMocks();
  });

  test('should render recipe card with basic information', () => {
    const { getByTestId, getByText } = render(<Swipe />);
    
    // Check if recipe card is rendered
    expect(getByTestId('recipe-card')).toBeInTheDocument();
    
    // Check if recipe title is displayed
    expect(getByText('Pizza')).toBeInTheDocument();
    
    // Check if recipe image is rendered
    const recipeImage = getByTestId('recipe-image');
    expect(recipeImage).toBeInTheDocument();
    expect(recipeImage).toHaveAttribute('src', 'pizza.jpg');
  });

  test('should render like and dislike buttons', () => {
    const { getByLabelText } = render(<Swipe />);
    
    // Check if like button exists
    expect(getByLabelText('Like recipe')).toBeInTheDocument();
    
    // Check if dislike button exists
    expect(getByLabelText('Dislike recipe')).toBeInTheDocument();
  });

  test('should render loading state when loading', () => {
    useRecipes.mockReturnValue({ 
      ...mockUseRecipes, 
      loading: true,
      recipes: [] 
    });
    const { getByText } = render(<Swipe />);
    expect(getByText('Loading recipes...')).toBeInTheDocument();
  });

  test('should render error state when there is an error', () => {
    useRecipes.mockReturnValue({ 
      ...mockUseRecipes, 
      error: 'Failed to load recipes',
      recipes: [] 
    });
    const { getByText } = render(<Swipe />);
    expect(getByText('Failed to load recipes')).toBeInTheDocument();
  });

  test('should not render buttons when no recipes are available', () => {
    useRecipes.mockReturnValue({ 
      ...mockUseRecipes, 
      recipes: [] 
    });
    
    const { queryByLabelText } = render(<Swipe />);
    expect(queryByLabelText('Like recipe')).not.toBeInTheDocument();
    expect(queryByLabelText('Dislike recipe')).not.toBeInTheDocument();
  });
});

describe('Swipe Component - Like/Dislike Functionality', () => {
  const mockRecipe = {
    idMeal: '1',
    strMeal: 'Pizza',
    strMealThumb: 'pizza.jpg',
    strCategory: 'Italian',
    strArea: 'Italian'
  };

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

  beforeEach(() => {
    useRecipes.mockReturnValue(mockUseRecipes);
    jest.clearAllMocks();
  });

  test('should call likeRecipe when like button is clicked', async () => {
    const { getByLabelText } = render(<Swipe />);
    
    // Click the like button
    const likeButton = getByLabelText('Like recipe');
    fireEvent.click(likeButton);

    // Wait for the like function to be called
    await waitFor(() => {
      expect(mockUseRecipes.likeRecipe).toHaveBeenCalledWith(mockRecipe);
      expect(mockUseRecipes.removeRecipeFromStack).toHaveBeenCalledWith(mockRecipe.idMeal);
    });
  });

  test('should call dislikeRecipe when dislike button is clicked', async () => {
    const { getByLabelText } = render(<Swipe />);
    
    // Click the dislike button
    const dislikeButton = getByLabelText('Dislike recipe');
    fireEvent.click(dislikeButton);

    // Wait for the dislike function to be called
    await waitFor(() => {
      expect(mockUseRecipes.dislikeRecipe).toHaveBeenCalledWith(mockRecipe);
      expect(mockUseRecipes.removeRecipeFromStack).toHaveBeenCalledWith(mockRecipe.idMeal);
    });
  });

  test('should not call like/dislike functions when no recipes are available', () => {
    useRecipes.mockReturnValue({ 
      ...mockUseRecipes, 
      recipes: [] 
    });
    
    render(<Swipe />);
    expect(mockUseRecipes.likeRecipe).not.toHaveBeenCalled();
    expect(mockUseRecipes.dislikeRecipe).not.toHaveBeenCalled();
  });
}); 