import { createClient } from "@/utils/supabase/server";
import Nav from "@/components/Nav";
import { deleteRecipe } from "@/app/actions";
import { notFound } from "next/navigation";

export default async function RecipeDetailPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: recipe } = await supabase
    .from("recipes")
    .select("*")
    .eq("id", id)
    .single();

  if (!recipe) return notFound();

  const deleteWithId = deleteRecipe.bind(null, id);

  return (
    <div style={{ minHeight: "100vh", background: "#FBF4E9" }}>
      <Nav />

      {/* Hero image */}
      <div style={s.hero}>
        {recipe.photo_url ? (
          <img src={recipe.photo_url} alt={recipe.name} style={s.heroImg} />
        ) : (
          <span style={{ fontSize: "5rem", opacity: 0.3 }}>🍽</span>
        )}
      </div>

      {/* Actions */}
      <div style={s.actions}>
        <form action={deleteWithId}>
          <button
            type="submit"
            style={s.danger}
            onClick={(e) => {
              if (!confirm("Delete this recipe?")) e.preventDefault();
            }}
          >
            Delete
          </button>
        </form>
        <a href={`/recipes/${id}/edit`} style={s.edit}>
          Edit
        </a>
      </div>

      <div style={s.body}>
        {/* Tags */}
        {recipe.tags?.length > 0 && (
          <div style={s.tags}>
            {recipe.tags.map((t) => (
              <span key={t} style={s.tag}>
                {t}
              </span>
            ))}
          </div>
        )}

        <h1 style={s.title}>{recipe.name}</h1>

        {/* Links */}
        <div style={s.links}>
          {recipe.instagram_url && (
            <a
              href={recipe.instagram_url}
              target="_blank"
              rel="noopener"
              style={{
                ...s.link,
                color: "#C13584",
                borderColor: "#C13584",
                background: "rgba(193,53,132,0.06)",
              }}
            >
              📸 Instagram Post
            </a>
          )}
          {recipe.youtube_url && (
            <a
              href={recipe.youtube_url}
              target="_blank"
              rel="noopener"
              style={{
                ...s.link,
                color: "#FF0000",
                borderColor: "#FF0000",
                background: "rgba(255,0,0,0.05)",
              }}
            >
              ▶️ YouTube Video
            </a>
          )}
        </div>

        {/* Ingredients */}
        <div style={s.section}>
          <p style={s.sectionLabel}>Ingredients</p>
          <ul style={s.ingList}>
            {(recipe.ingredients || []).map((ing, i) => (
              <li key={i} style={s.ingItem}>
                <span style={s.ingQty}>{ing.quantity}</span>
                {ing.unit && <span style={s.ingUnit}>{ing.unit}</span>}
                <span style={s.ingName}>{ing.name}</span>
              </li>
            ))}
            {(!recipe.ingredients || recipe.ingredients.length === 0) && (
              <li style={s.ingItem}>No ingredients listed.</li>
            )}
          </ul>
        </div>

        {/* Method */}
        <div style={s.section}>
          <p style={s.sectionLabel}>Method</p>
          <p style={s.prose}>{recipe.process || "No method added yet."}</p>
        </div>

        {/* Tips */}
        {recipe.tips && (
          <div style={s.section}>
            <p style={s.sectionLabel}>Pro Tips</p>
            <div style={s.tipsBox}>
              <p style={s.prose}>{recipe.tips}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  hero: {
    width: "100%",
    height: "320px",
    background: "linear-gradient(135deg, #EFE1C8, #d4b896)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  },
  heroImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    inset: 0,
  },
  actions: {
    display: "flex",
    gap: "10px",
    padding: "1rem 2rem",
    justifyContent: "flex-end",
    borderBottom: "1.5px solid #EFE1C8",
  },
  danger: {
    background: "transparent",
    color: "#c0392b",
    border: "1.5px solid #c0392b",
    borderRadius: "100px",
    fontFamily: "inherit",
    fontSize: "0.875rem",
    padding: "8px 18px",
    cursor: "pointer",
  },
  edit: {
    padding: "8px 18px",
    border: "1.5px solid #EFE1C8",
    borderRadius: "100px",
    color: "#6B3D2E",
    textDecoration: "none",
    fontSize: "0.875rem",
    fontWeight: "500",
  },
  body: { maxWidth: "720px", margin: "0 auto", padding: "2rem 2rem 5rem" },
  tags: { display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "1rem" },
  tag: {
    fontSize: "0.7rem",
    fontWeight: "500",
    textTransform: "uppercase",
    padding: "3px 9px",
    borderRadius: "100px",
    background: "#FBF4E9",
    color: "#7A8C6E",
    border: "1px solid #EFE1C8",
  },
  title: {
    fontFamily: "Georgia, serif",
    fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
    fontWeight: "700",
    color: "#2C1810",
    lineHeight: 1.15,
    marginBottom: "1.5rem",
  },
  links: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginBottom: "2rem",
  },
  link: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    padding: "8px 16px",
    borderRadius: "100px",
    fontSize: "0.85rem",
    fontWeight: "500",
    textDecoration: "none",
    border: "1.5px solid",
  },
  section: {
    marginBottom: "2.2rem",
    paddingTop: "1.8rem",
    borderTop: "1.5px solid #EFE1C8",
  },
  sectionLabel: {
    fontSize: "0.72rem",
    fontWeight: "500",
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#C1440E",
    marginBottom: "0.9rem",
  },
  ingList: { listStyle: "none", padding: 0 },
  ingItem: {
    padding: "7px 0",
    borderBottom: "1px solid #EFE1C8",
    fontSize: "0.95rem",
    paddingLeft: "16px",
    position: "relative",
    lineHeight: 1.4,
    ingItem: {
      padding: "7px 0",
      borderBottom: "1px solid #EFE1C8",
      fontSize: "0.95rem",
      display: "flex",
      gap: "8px",
      alignItems: "baseline",
      lineHeight: 1.4,
    },
  },
  prose: {
    fontSize: "0.95rem",
    lineHeight: 1.8,
    color: "#2C1810",
    whiteSpace: "pre-wrap",
  },
  tipsBox: {
    background: "linear-gradient(135deg, #fff8ee, #fdf1dc)",
    border: "1.5px solid #C9963A",
    borderRadius: "12px",
    padding: "1.2rem 1.4rem",
  },
  ingQty: { fontWeight: "600", color: "#2C1810", minWidth: "30px" },
  ingUnit: { color: "#6B3D2E", marginRight: "4px" },
  ingName: { color: "#2C1810" },
};
