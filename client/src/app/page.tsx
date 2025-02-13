// Get recipes page
'use client';
import React, { useState, useRef } from 'react';
import TinderCard from 'react-tinder-card';
import { ChevronDown, ChevronUp, Clock, Users } from 'lucide-react';

// defining interfaces
interface Recipe {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strMealThumb: string;
  strInstructions: string;
  [key: string]: string | undefined; // For dynamic ingredient properties
}

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [likedRecipes, setLikedRecipes] = useState<Recipe[]>([]);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  
  const alreadyRemoved = useRef<string[]>([]);
  const childRefs = useRef<any[]>([]);

  //fetches Recipes from API
  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const recipes = [];
      for (let i = 0; i < 5; i++) {
        const response = await fetch('http://localhost:8000/api/test-recipe');
        const data = await response.json();
        recipes.push(data.meals[0]);
      }
      setRecipes(recipes);
      alreadyRemoved.current = [];
      childRefs.current = Array(recipes.length).fill(0).map((i) => React.createRef());
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  const swiped = (direction: string, recipe: Recipe) => {
    if (direction === 'right') {
      setLikedRecipes((prev) => [...prev, recipe]);
    }
    alreadyRemoved.current.push(recipe.idMeal);
  };

  const outOfFrame = (recipe: Recipe) => {
    setRecipes((prev) => prev.filter(r => r.idMeal !== recipe.idMeal));
    if (recipes.length <= 2) {
      fetchRecipes();
    }
  };

  const swipe = (dir: string) => {
    const cardsLeft = recipes.filter(recipe => !alreadyRemoved.current.includes(recipe.idMeal));
    if (cardsLeft.length) {
      const toBeRemoved = cardsLeft[cardsLeft.length - 1].idMeal;
      const index = recipes.map(recipe => recipe.idMeal).indexOf(toBeRemoved);
      alreadyRemoved.current.push(toBeRemoved);
      childRefs.current[index]?.current?.swipe(dir);
    }
  };

  const toggleRecipeDetails = (recipeId: string) => {
    setExpandedCard(expandedCard === recipeId ? null : recipeId);
  };

  const getIngredientsList = (recipe: Recipe): string[] => {
    const ingredients: string[] = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`${measure} ${ingredient}`);
      }
    }
    return ingredients;
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-pink-50">
      {recipes.length === 0 && !loading && (
        <button
          onClick={fetchRecipes}
          className="px-4 py-2 bg-blue-200 text-blue-800 rounded hover:bg-blue-300 transition-colors"
        >
          Start Swiping
        </button>
      )}

      {loading && (
        <div className="text-xl text-purple-700">Loading recipes...</div>
      )}

      <div className="relative w-full max-w-md h-[600px]">
        {recipes.map((recipe, index) => (
          <TinderCard
            ref={childRefs.current[index]}
            key={recipe.idMeal}
            onSwipe={(dir) => swiped(dir, recipe)}
            onCardLeftScreen={() => outOfFrame(recipe)}
            className="absolute w-full h-[500px]"
          >
            <div className="relative w-full h-full bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-purple-100">
              <img 
                src={recipe.strMealThumb} 
                alt={recipe.strMeal}
                className="w-full h-2/5 object-cover"
              />
              <div className="p-4 bg-purple-50 h-3/5 overflow-y-auto">
                <h2 className="text-2xl font-bold text-purple-800 mb-2">{recipe.strMeal}</h2>
                
                <div className="flex gap-4 mb-4">
                  <div className="flex items-center gap-1 text-purple-700">
                    <Clock className="w-4 h-4" />
                    <span>30 mins</span>
                  </div>
                  <div className="flex items-center gap-1 text-purple-700">
                    <Users className="w-4 h-4" />
                    <span>4 servings</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-purple-200 text-purple-800 rounded-full text-sm">
                    {recipe.strCategory}
                  </span>
                  <span className="px-2 py-1 bg-purple-200 text-purple-800 rounded-full text-sm">
                    {recipe.strArea}
                  </span>
                </div>

                <button
                  onClick={() => toggleRecipeDetails(recipe.idMeal)}
                  className="flex items-center gap-2 text-purple-700 mb-2"
                >
                  View {expandedCard === recipe.idMeal ? 'Less' : 'More'}
                  {expandedCard === recipe.idMeal ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {expandedCard === recipe.idMeal && (
                  <div className="mt-2">
                    <h3 className="font-semibold text-purple-800 mb-2">Ingredients:</h3>
                    <ul className="list-disc pl-4 mb-4">
                      {getIngredientsList(recipe).map((ingredient, idx) => (
                        <li key={idx} className="text-purple-700">{ingredient}</li>
                      ))}
                    </ul>
                    <h3 className="font-semibold text-purple-800 mb-2">Instructions:</h3>
                    <p className="text-purple-700 whitespace-pre-line">
                      {recipe.strInstructions}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </TinderCard>
        ))}
      </div>

      {recipes.length > 0 && (
        <div className="flex gap-4 mt-4">
          <button
            onClick={() => swipe('left')}
            className="px-6 py-3 bg-red-200 text-red-700 rounded-full hover:bg-red-300 transition-colors"
          >
            ✕
          </button>
          <button
            onClick={() => swipe('right')}
            className="px-6 py-3 bg-green-200 text-green-700 rounded-full hover:bg-green-300 transition-colors"
          >
            ♥
          </button>
        </div>
      )}

      {likedRecipes.length > 0 && (
        <div className="mt-8 w-full max-w-md">
          <h2 className="text-xl font-bold mb-4 text-purple-800">Saved Recipes</h2>
          <div className="space-y-2">
            {likedRecipes.map((recipe) => (
              <div 
                key={recipe.idMeal}
                className="flex items-center gap-2 p-2 bg-purple-50 rounded shadow border border-purple-100"
              >
                <img 
                  src={recipe.strMealThumb} 
                  alt={recipe.strMeal}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1">
                  <span className="text-purple-700 font-medium">{recipe.strMeal}</span>
                  <div className="text-sm text-purple-600">
                    {recipe.strCategory} • {recipe.strArea}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}