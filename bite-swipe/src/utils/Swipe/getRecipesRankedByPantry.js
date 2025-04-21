import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

const API_BASE = "https://www.themealdb.com/api/json/v1/1";

// Helper to normalize ingredient names
function normalizeIngredient(ingredient) {
  const lower = ingredient.toLowerCase();

  if (lower.includes("chicken")) return "chicken";
  if (lower.includes("beef")) return "beef";
  if (lower.includes("tofu")) return "tofu";
  if (lower.includes("pork")) return "pork";

  return lower;
}

export async function getRecipesRankedByPantry(userId) {
  if (!userId) throw new Error("User ID is required");

  // Step 1: Fetch pantry items from Firestore and normalize
  const pantryRef = collection(db, "pantry", userId, "items");
  const snapshot = await getDocs(pantryRef);
  const pantryIngredients = snapshot.docs.map((doc) =>
    normalizeIngredient(doc.data().name)
  );

  const recipeMap = new Map();

  // Step 2: Fetch recipes per ingredient
  await Promise.all(
    pantryIngredients.map(async (ingredient) => {
      try {
        const res = await fetch(
          `${API_BASE}/filter.php?i=${encodeURIComponent(ingredient)}`
        );
        const data = await res.json();
        if (!data.meals) return;

        data.meals.forEach((meal) => {
          const key = meal.idMeal;
          if (recipeMap.has(key)) {
            recipeMap.get(key).matchCount += 1;
          } else {
            recipeMap.set(key, {
              idMeal: meal.idMeal,
              strMeal: meal.strMeal,
              strMealThumb: meal.strMealThumb,
              matchCount: 1,
            });
          }
        });
      } catch (err) {
        console.error(
          `Error fetching recipes for ingredient: ${ingredient}`,
          err
        );
      }
    })
  );

  // Step 3: Sort by match count
  const rankedRecipes = Array.from(recipeMap.values()).sort(
    (a, b) => b.matchCount - a.matchCount
  );

  // Step 4: Fetch full recipe details for top N
  const topRecipes = rankedRecipes.slice(0, 15);
  const fullDetails = await Promise.all(
    topRecipes.map(async (r) => {
      try {
        const res = await fetch(`${API_BASE}/lookup.php?i=${r.idMeal}`);
        const data = await res.json();
        return data.meals?.[0] || null;
      } catch {
        return null;
      }
    })
  );

  return fullDetails.filter(Boolean);
}
