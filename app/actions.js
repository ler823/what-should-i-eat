"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

// ── AUTH ──

export async function login(formData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (error) return redirect("/login?error=Invalid email or password");
  revalidatePath("/", "layout");
  redirect("/");
}

export async function signup(formData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (error) return redirect("/signup?error=" + error.message);
  revalidatePath("/", "layout");
  redirect("/");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

// ── RECIPES ──

export async function createRecipe(formData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const tagsRaw = formData.get("tags");
  const tags = tagsRaw
    ? tagsRaw
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const ingredientsRaw = formData.get("ingredients");
  const ingredients = ingredientsRaw ? JSON.parse(ingredientsRaw) : [];

  const { error } = await supabase.from("recipes").insert({
    user_id: user.id,
    name: formData.get("name"),
    photo_url: formData.get("photo_url") || null,
    ingredients,
    process: formData.get("process"),
    tips: formData.get("tips"),
    tags,
    instagram_url: formData.get("instagram_url") || null,
    youtube_url: formData.get("youtube_url") || null,
  });

  if (error) throw new Error(error.message);
  revalidatePath("/");
  redirect("/");
}

export async function updateRecipe(id, formData) {
  const supabase = await createClient();

  const tagsRaw = formData.get("tags");
  const tags = tagsRaw
    ? tagsRaw
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  const ingredientsRaw = formData.get("ingredients");
  const ingredients = ingredientsRaw ? JSON.parse(ingredientsRaw) : [];

  const { error } = await supabase
    .from("recipes")
    .update({
      name: formData.get("name"),
      photo_url: formData.get("photo_url") || null,
      ingredients,
      process: formData.get("process"),
      tips: formData.get("tips"),
      tags,
      instagram_url: formData.get("instagram_url") || null,
      youtube_url: formData.get("youtube_url") || null,
    })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath(`/recipes/${id}`);
  redirect(`/recipes/${id}`);
}

export async function deleteRecipe(id) {
  const supabase = await createClient();
  await supabase.from("recipes").delete().eq("id", id);
  revalidatePath("/");
  redirect("/");
}
