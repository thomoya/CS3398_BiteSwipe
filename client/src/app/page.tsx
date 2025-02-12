// Get recipes page
'use client';
import React, { useState, useRef } from 'react';
import TinderCard from 'react-tinder-card';

export default function Home() {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [likedRecipes, setLikedRecipes] = useState<any[]>([]);
  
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

  const swiped = (direction: string, recipe: any) => {
    if (direction === 'right') {
      setLikedRecipes((prev) => [...prev, recipe]);
    }
    alreadyRemoved.current.push(recipe.idMeal);
  };

  const outOfFrame = (recipe: any) => {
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
                className="w-full h-3/5 object-cover"
              />
              <div className="p-4 bg-purple-50">
                <h2 className="text-2xl font-bold text-purple-800 mb-2">{recipe.strMeal}</h2>
                <p className="text-purple-700">Category: {recipe.strCategory}</p>
                <p className="text-purple-700">Cuisine: {recipe.strArea}</p>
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
          <h2 className="text-xl font-bold mb-4 text-purple-800">Liked Recipes</h2>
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
                <span className="text-purple-700">{recipe.strMeal}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}