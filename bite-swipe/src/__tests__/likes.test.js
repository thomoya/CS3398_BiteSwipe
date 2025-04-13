//Ally Imperial
//Unit test for the likes component
import React from "react";
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Likes from '../pages/features/Likes/likes.jsx';

// Mock the RecipeContext
jest.mock('../context/RecipeContext', () => ({
  useRecipes: jest.fn()
}));

import { useRecipes } from "../context/RecipeContext";

describe('Likes Component', () => {
// doing a sample recipe data for testing
    const mockRecipes = [
      {
        idMeal: '1',
        strMeal: 'Pasta Carbonara',
        strCategory: 'Italian',
        strArea: 'Italy',
        strMealThumb: 'https://example.com/pasta.jpg',
        strTags: 'Pasta,Italian,Dinner',
        strInstructions: 'Cook pasta, add sauce.',
        strIngredient1: 'Pasta',
        strMeasure1: '200g',
        strIngredient2: 'Eggs',
        strMeasure2: '2',
        strIngredient3: 'Cheese',
        strMeasure3: '50g'
      },
      {
        idMeal: '2',
        strMeal: 'Burger',
        strCategory: 'American',
        strArea: 'US',
        strMealThumb: 'https://example.com/burger.jpg',
        strTags: 'Beef,American',
        strInstructions: 'Grill patty, add toppings.'
      }
    ];

    test('Search function should filter recipe correctly', async () => {
        const mockUnlikeRecipe = jest.fn();
        useRecipes.mockReturnValue({
          likedRecipes: mockRecipes,
          unlikeRecipe: mockUnlikeRecipe,
          error: null
        });

        render(<Likes />);
        
        // We need to target specifically by class name since there are multiple elements with the same text
        expect(screen.getByRole('heading', { name: 'Pasta Carbonara' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { name: 'Burger' })).toBeInTheDocument();

        const searchInput = screen.getByPlaceholderText('Search for a swipe!');
        fireEvent.change(searchInput, { target: { value: 'pasta' } });
        
        // Verify filtered results - checking headings to be more specific
        await waitFor(() => {
          expect(screen.getByRole('heading', { name: 'Pasta Carbonara' })).toBeInTheDocument();
          expect(screen.queryByRole('heading', { name: 'Burger' })).not.toBeInTheDocument();
        });
        
        // Clear search and verify all recipes are shown again
        const clearButton = screen.getByRole('button', { 
          name: '' // The SVG doesn't have accessible text, so we just look for a button
        });
        fireEvent.click(clearButton);
        
        await waitFor(() => {
          expect(screen.getByRole('heading', { name: 'Pasta Carbonara' })).toBeInTheDocument();
          expect(screen.getByRole('heading', { name: 'Burger' })).toBeInTheDocument();
        });
        
        // Test category search
        fireEvent.change(searchInput, { target: { value: 'italian' } });
        
        await waitFor(() => {
          expect(screen.getByRole('heading', { name: 'Pasta Carbonara' })).toBeInTheDocument();
          expect(screen.queryByRole('heading', { name: 'Burger' })).not.toBeInTheDocument();
        });
      });

      //2nd test: Modal Test
      test('Details button should be able to open and close recipe modal.', async () => {
        useRecipes.mockReturnValue({
            likedRecipes: mockRecipes,
            unlikeRecipe: jest.fn(),
            error: null
          });

        const { container } = render(<Likes />);

        expect(screen.queryByText('Ingredients')).not.toBeInTheDocument();

        const viewDetailsButtons = screen.getAllByText('View Details');
        fireEvent.click(viewDetailsButtons[0]);
    
        // Verify the modal is now visible with recipe details
        await waitFor(() => {
          expect(screen.getByText('Ingredients')).toBeInTheDocument();
          expect(screen.getByText('Instructions')).toBeInTheDocument();
          expect(screen.getByText('Cook pasta, add sauce.')).toBeInTheDocument();
          
          // Check for ingredients list items
          expect(screen.getByText('200g Pasta')).toBeInTheDocument();
          expect(screen.getByText('2 Eggs')).toBeInTheDocument();
          expect(screen.getByText('50g Cheese')).toBeInTheDocument();
        });
    
        // Test that clicking outside the modal closes it
        const modalBackdrop = container.querySelector('.modal-backdrop');
        fireEvent.click(modalBackdrop);
    
        await waitFor(() => {
          expect(screen.queryByText('Ingredients')).not.toBeInTheDocument();
        });
    
        // Open the modal again
        fireEvent.click(viewDetailsButtons[0]);
    
        // Close using the close button - directly query the button by class
        await waitFor(() => {
          const closeButton = container.querySelector('.modal-close-button');
          expect(closeButton).toBeInTheDocument();
          fireEvent.click(closeButton);
        });
    
        // Verify the modal is no longer visible
        await waitFor(() => {
          expect(screen.queryByText('Ingredients')).not.toBeInTheDocument();
        });
      });
});