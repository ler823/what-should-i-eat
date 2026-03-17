"use client";

import { logout } from "@/app/actions";
import { useRouter } from "next/navigation";

export default function Nav() {
  const router = useRouter();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div
          className="cursor-pointer text-xl font-bold tracking-tight text-gray-900 hover:opacity-80 transition-opacity"
          onClick={() => router.push("/")}
        >
          <span className="text-pink-600">pinche</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            className="cursor-pointer rounded-md px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            onClick={() => router.push("/")}
          >
            All Recipes
          </button>
          <button
            className="cursor-pointer hover:bg-pink-400 rounded-md bg-pink-600 px-4 py-2 text-sm font-medium text-white transition-colors"
            onClick={() => router.push("/recipes/new")}
          >
            + Add Recipe
          </button>
          <form action={logout}>
            <button
              type="submit"
              className="rounded-md px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              Log out
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}
