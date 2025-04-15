import { fetchNutritionData } from '../../pages/features/Pantry/pantry';

global.fetch = jest.fn();

describe("fetchNutritionData", () => {
  const apiKey = "fake_api_key";
  const mockResponse = [
    {
      name: "banana",
      calories: 100,
      sugar_g: 12,
    },
  ];

  beforeEach(() => {
    fetch.mockClear();
  });

  test("calls the correct API endpoint", async () => {
    fetch.mockResolvedValueOnce({
      json: () => Promise.resolve(mockResponse),
    });

    await fetchNutritionData("banana", process.env.REACT_APP_NUTRITION_API_KEY);

    expect(fetch).toHaveBeenCalledWith(
      "https://api.api-ninjas.com/v1/nutrition?query=banana",
      {
        headers: { "X-Api-Key": process.env.REACT_APP_NUTRITION_API_KEY },
      }
    );
  });

  test("returns correct data from the API", async () => {
    fetch.mockResolvedValueOnce({
      json: () => Promise.resolve(mockResponse),
    });

    const result = await fetchNutritionData("banana", apiKey);
    expect(result).toEqual(mockResponse);
  });

  test("throws an error when fetch fails", async () => {
    fetch.mockRejectedValueOnce(new Error("API Error"));

    await expect(fetchNutritionData("banana", apiKey)).rejects.toThrow("API Error");
  });
});