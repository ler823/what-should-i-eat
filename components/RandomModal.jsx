"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function RandomModal({
  randomRecipe,
  setRandomRecipe,
  pickRandom,
}) {
  const router = useRouter();
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={() => setRandomRecipe(null)}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="mb-4 flex h-48 items-center justify-center overflow-hidden rounded-xl bg-gray-100 relative">
          {randomRecipe.photo_url ? (
            <Image
              src={randomRecipe.photo_url}
              alt={randomRecipe.name}
              className="h-full w-full object-cover"
              fill
            />
          ) : (
            <span className="text-5xl opacity-40">🍽</span>
          )}
        </div>

        {/* Content */}
        <p className="text-sm text-gray-400">Tonight, you&apos;re making…</p>
        <p className="mt-1 text-xl font-bold text-gray-900">
          {randomRecipe.name}
        </p>

        {randomRecipe.tags?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {randomRecipe.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-pink-50 px-2.5 py-0.5 text-xs text-pink-600"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex gap-3">
          <button
            className="flex-1 rounded-lg border border-gray-200 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={pickRandom}
          >
            Pick again
          </button>
          <button
            className="flex-1 rounded-lg bg-pink-600 py-2 text-sm font-medium text-white hover:bg-pink-400 transition-colors cursor-pointer"
            onClick={() => {
              setRandomRecipe(null);
              router.push(`/recipes/${randomRecipe.id}`);
            }}
          >
            View Recipe
          </button>
        </div>
      </div>
    </div>
  );
}
