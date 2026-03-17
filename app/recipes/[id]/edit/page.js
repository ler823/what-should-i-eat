import { createClient } from "@/utils/supabase/server";
import Nav from "@/components/Nav";
import RecipeForm from "@/components/RecipeForm";
import { notFound } from "next/navigation";

export default async function EditRecipePage({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: recipe } = await supabase
    .from("recipes")
    .select("*")
    .eq("id", id)
    .single();

  if (!recipe) return notFound();

  return (
    <>
      <Nav />
      <RecipeForm recipe={recipe} />
    </>
  );
}
