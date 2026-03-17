"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import RecipeCard from "./RecipeCard";
import RandomModal from "./RandomModal";
import Image from "next/image";

export default function HomeClient({ recipes }) {
  const [query, setQuery] = useState("");
  const [randomRecipe, setRandomRecipe] = useState(null);
  const router = useRouter();

  function pickRandom() {
    if (!recipes.length) return alert("Add some recipes first!");
    setRandomRecipe(recipes[Math.floor(Math.random() * recipes.length)]);
  }

  const filtered = recipes.filter((r) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      r.name.toLowerCase().includes(q) ||
      (r.tags || []).some((t) => t.toLowerCase().includes(q)) ||
      (r.ingredients || "").toLowerCase().includes(q)
    );
  });

  return (
    <>
      {/* Hero */}
      <div className="py-16 text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-gray-400">
          Your personal cookbook
        </p>
        <h1 className="mt-2 text-4xl font-bold text-gray-900">
          Not sure <em className="text-pink-600 not-italic">what to cook?</em>
        </h1>
        <p className="mt-2 text-gray-500">Let fate decide.</p>
        <button
          className="mt-6 rounded-full bg-pink-600 px-6 py-3 text-sm font-semibold text-white hover:bg-pink-400 transition-colors cursor-pointer"
          onClick={pickRandom}
        >
          Surprise me
        </button>
      </div>

      {/* Grid header */}
      <div className="flex items-center gap-3 mb-4 px-4">
        <h2 className="text-xl font-semibold text-gray-900">Saved Recipes</h2>
        <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-sm text-gray-500">
          {recipes.length} recipe{recipes.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Search */}
      <div className="mb-6 px-4">
        <input
          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm placeholder-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          placeholder="Search recipes or tags…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 px-4">
        {filtered.length === 0 ? (
          <div className="col-span-full py-20 text-center text-gray-400">
            <p className="text-4xl opacity-40">
              {recipes.length ? "🔍" : "📖"}
            </p>
            <p className="mt-3">
              {recipes.length
                ? "No recipes match your search."
                : "No recipes yet. Hit + Add Recipe to start."}
            </p>
          </div>
        ) : (
          filtered.map((r) => <RecipeCard key={r.id} recipe={r} />)
        )}
      </div>

      {/* Random modal */}
      {randomRecipe && (
        <RandomModal
          randomRecipe={randomRecipe}
          setRandomRecipe={setRandomRecipe}
          // recipes={recipes}
          pickRandom={pickRandom}
        />
      )}
    </>
  );
}
