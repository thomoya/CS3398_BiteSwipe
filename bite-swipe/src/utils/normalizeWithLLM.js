import { mealDbIngredients } from "./mealDBIngredients";

export async function normalizeWithLLM(unmatchedIngredients = []) {
  if (
    !process.env.REACT_APP_OPENAI_API_KEY ||
    unmatchedIngredients.length === 0
  )
    return [];

  const systemMessage = `
You are a grocery item normalizer. Given a list of messy grocery item names,
your job is to clean and match each item as closely as possible to a standardized list of ingredients.

Only return items from this list:
${mealDbIngredients.join(", ")}

If none of the inputs match, return an empty list. Otherwise, return a clean comma-separated line of matches.
`;

  const userInput = `
Here are the ingredients to normalize:
${unmatchedIngredients.join(", ")}
`;

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemMessage },
          { role: "user", content: userInput },
        ],
        max_tokens: 500,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("🔴 OpenAI error:", data);
      return [];
    }

    const raw = data.choices?.[0]?.message?.content || "";
    const cleaned = raw
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter((item) => item.length > 0);

    return cleaned;
  } catch (err) {
    console.error("🔴 Error normalizing with LLM:", err);
    return [];
  }
}
