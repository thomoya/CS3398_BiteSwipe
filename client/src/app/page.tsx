'use client';
import { useState } from 'react';

export default function Home() {
  const [recipe, setRecipe] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchRecipe = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/test-recipe');
      const data = await response.json();
      setRecipe(data.meals[0]);
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  // Helper function to get all ingredients
  const getIngredients = (recipe: any) => {
    const ingredients = [];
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
    <main className="flex min-h-screen flex-col items-center p-8">
      <button
        onClick={fetchRecipe}
        disabled={loading}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400 mb-8"
      >
        {loading ? 'Loading...' : 'Get Random Recipe'}
      </button>

      {recipe && (
        <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-6">
          {/* Changed text-gray-700 to text-black */}
          <h2 className="text-3xl font-bold mb-4 text-center text-black">{recipe.strMeal}</h2>
          
          <div className="mb-6">
            <img 
              src={recipe.strMealThumb} 
              alt={recipe.strMeal} 
              className="w-full rounded-lg shadow-md"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-black">Ingredients</h3>
              <ul className="list-disc pl-5 space-y-1">
                {getIngredients(recipe).map((ingredient, index) => (
                  <li key={index} className="text-black">{ingredient}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3 text-black">Details</h3>
              <p className="text-black mb-2">Category: {recipe.strCategory}</p>
              <p className="text-black mb-2">Area: {recipe.strArea}</p>
              {recipe.strTags && (
                <p className="text-black mb-2">Tags: {recipe.strTags}</p>
              )}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-3 text-black">Instructions</h3>
            <div className="space-y-4">
              {recipe.strInstructions.split('\r\n').map((instruction: string, index: number) => (
                instruction.trim() && (
                  <p key={index} className="text-black">
                    {instruction}
                  </p>
                )
              ))}
            </div>
          </div>

          {recipe.strYoutube && (
            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-3 text-black">Video Tutorial</h3>
              <a 
                href={recipe.strYoutube} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 hover:text-blue-600"
              >
                Watch on YouTube
              </a>
            </div>
          )}
        </div>
      )}
    </main>
  );
}