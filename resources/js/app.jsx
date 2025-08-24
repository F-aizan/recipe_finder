import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
// import "./app.css";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Fetch recipes
  const searchRecipes = async () => {
    const res = await fetch(`/api/recipes?ingredient=${ingredient}`);
    const data = await res.json();
    setRecipes(data);
    setSelectedRecipe(null);
  };

  // Fetch recipe details
  const getRecipeDetails = async (id) => {
    const res = await fetch(`/api/recipe/${id}`);
    const data = await res.json();
    setSelectedRecipe(data);
  };

  // Fetch favorites
  const loadFavorites = async () => {
    const res = await fetch("/api/favorites");
    const data = await res.json();
    setFavorites(data);
  };

  // Add to favorites
  const addToFavorites = async (recipe) => {
    await fetch("/api/favorites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        recipe_id: recipe.id,
        title: recipe.title,
        image: recipe.image,
      }),
    });
    loadFavorites();
  };

  // Remove from favorites
  const removeFromFavorites = async (recipeId) => {
    await fetch(`/api/favorites/${recipeId}`, { method: "DELETE" });
    loadFavorites();
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">🍳 Recipe Finder</h1>

      {/* Search Bar */}
      <div className="flex gap-2 mb-6 justify-center">
        <input
          type="text"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          placeholder="Enter an ingredient (e.g. chicken)"
          className="border rounded-lg px-4 py-2 w-1/2"
        />
        <button
          onClick={searchRecipes}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Recipe List */}
        {!selectedRecipe &&
          recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white shadow-md rounded-lg p-4"
            >
              <img
                src={recipe.image}
                alt={recipe.title}
                className="rounded-lg mb-2"
              />
              <h2 className="font-semibold">{recipe.title}</h2>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => getRecipeDetails(recipe.id)}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Details
                </button>
                <button
                  onClick={() => addToFavorites(recipe)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  ❤️ Save
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Recipe Details */}
      {selectedRecipe && (
        <div className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto mt-6">
          <button
            onClick={() => setSelectedRecipe(null)}
            className="text-sm text-blue-500 mb-4"
          >
            ← Back to results
          </button>
          <h2 className="text-2xl font-bold mb-2">{selectedRecipe.title}</h2>
          <img
            src={selectedRecipe.image}
            alt={selectedRecipe.title}
            className="rounded-lg mb-4"
          />
          <p dangerouslySetInnerHTML={{ __html: selectedRecipe.summary }} />
        </div>
      )}

      {/* Favorites Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">❤️ Favorites</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {favorites.map((fav) => (
            <div
              key={fav.id}
              className="bg-white shadow-md rounded-lg p-4"
            >
              <img
                src={fav.image}
                alt={fav.title}
                className="rounded-lg mb-2"
              />
              <h2 className="font-semibold">{fav.title}</h2>
              <button
                onClick={() => removeFromFavorites(fav.recipe_id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 mt-2"
              >
                🗑 Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);
