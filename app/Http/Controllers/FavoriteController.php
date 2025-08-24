<?php

namespace App\Http\Controllers;

use App\Models\Favorite;
use Illuminate\Http\Request;

class FavoriteController extends Controller
{
    public function index()
    {
        return Favorite::all();
    }

    public function store(Request $request)
    {
        $favorite = Favorite::create([
            'recipe_id' => $request->input('recipe_id'),
            'title'     => $request->input('title'),
            'image'     => $request->input('image'),
        ]);

        return response()->json($favorite, 201);
    }

    public function destroy($id)
    {
        $favorite = Favorite::where('recipe_id', $id)->first();
        if ($favorite) {
            $favorite->delete();
            return response()->json(['message' => 'Removed from favorites']);
        }
        return response()->json(['message' => 'Not found'], 404);
    }
}
