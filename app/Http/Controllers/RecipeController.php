<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class RecipeController extends Controller {

    // GET /api/recipes?ingredient=chicken
    public function search(Request $request) {

        $ingredient = $request->query('ingredient', 'chicken');

        $response = Http::get("https://api.spoonacular.com/recipes/findByIngredients", [
            'ingredients' => $ingredient,
            'number' => 10,
            'apiKey' => env('SPOONACULAR_KEY'),
        ]);
        if($response->successful()) {
            return $response->json();
        }

        return response()->json(['error' => 'Unable to fetch recipes'], 500);
    }

    // GET /api/recipe/{id}
    public function show($id)
    {
        $response = Http::get("https://api.spoonacular.com/recipes/{$id}/information", [
            'apiKey' => env('SPOONACULAR_KEY'),
        ]);

        if ($response->successful()) {
            return $response->json();
        }

        return response()->json(['error' => 'Unable to fetch recipe details'], 500);
    }
}