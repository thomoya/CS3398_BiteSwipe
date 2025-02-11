from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import httpx

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/test-recipe")
async def get_random_recipe():
    """Test endpoint that gets one random recipe"""
    async with httpx.AsyncClient() as client:
        response = await client.get("https://www.themealdb.com/api/json/v1/1/random.php")
        return response.json()