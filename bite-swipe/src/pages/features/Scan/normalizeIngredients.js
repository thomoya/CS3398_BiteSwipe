import { mealDbIngredients } from "../../../utils/Scan/mealDBIngredients";
import { normalizeWithLLM } from "../../../utils/Scan/normalizeWithLLM";

// This function is called from scan.jsx
export async function normalizeIngredients(rawString) {
  if (!rawString) return [];

  const rawItems = rawString
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  const matched = [];
  const unmatched = [];

  for (const item of rawItems) {
    if (mealDbIngredients.includes(item)) {
      matched.push(item);
    } else {
      unmatched.push(item);
    }
  }

  const fallbackMatches = await normalizeWithLLM(unmatched);
  const all = [...matched, ...fallbackMatches];
  const deduped = [...new Set(all)];

  return deduped;
}
