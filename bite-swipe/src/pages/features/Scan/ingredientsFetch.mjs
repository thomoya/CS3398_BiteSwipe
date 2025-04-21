import fetch from "node-fetch";

const response = await fetch(
  "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
);
const data = await response.json();

const names = data.meals.map((meal) => meal.strIngredient.toLowerCase());
console.log(JSON.stringify(names, null, 2)); // 🔥 logs full array as readable JSON
