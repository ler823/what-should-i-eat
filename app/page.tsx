import { createClient } from "@/utils/supabase/server";
import Nav from "@/components/Nav";
import HomeClient from "@/components/HomeClient";

export default async function HomePage() {
  const supabase = await createClient();
  const { data: recipes } = await supabase
    .from("recipes")
    .select("*")
    .order("created_at", { ascending: false });

  console.log(recipes);

  return (
    <div style={{ minHeight: "100vh", background: "#FBF4E9" }}>
      <Nav />
      <HomeClient recipes={recipes || []} />
    </div>
  );
}
