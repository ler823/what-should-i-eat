"use client";

import { useRouter } from "next/navigation";

export default function RecipeCard({ recipe }) {
  const router = useRouter();
  const ingCount = Array.isArray(recipe.ingredients)
    ? recipe.ingredients.length
    : 0;

  return (
    <div style={s.card} onClick={() => router.push(`/recipes/${recipe.id}`)}>
      <div style={s.img}>
        {recipe.photo_url ? (
          <img src={recipe.photo_url} alt={recipe.name} style={s.photo} />
        ) : (
          "🍽"
        )}
      </div>
      <div style={s.body}>
        {recipe.tags?.length > 0 && (
          <div style={s.tags}>
            {recipe.tags.map((t) => (
              <span key={t} style={s.tag}>
                {t}
              </span>
            ))}
          </div>
        )}
        <p style={s.name}>{recipe.name}</p>
        <p style={s.meta}>
          {ingCount} ingredient{ingCount !== 1 ? "s" : ""}
          {recipe.instagram_url || recipe.youtube_url ? " · 🔗 linked" : ""}
        </p>
      </div>
    </div>
  );
}

const s = {
  card: {
    background: "#FFFDF8",
    borderRadius: "16px",
    overflow: "hidden",
    border: "1.5px solid #EFE1C8",
    cursor: "pointer",
    boxShadow: "0 2px 12px rgba(44,24,16,0.1)",
    transition: "transform 0.2s",
  },
  img: {
    width: "100%",
    height: "180px",
    background: "linear-gradient(135deg, #EFE1C8, #ddc9a8)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "2.5rem",
    position: "relative",
    overflow: "hidden",
  },
  photo: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    inset: 0,
  },
  body: { padding: "1rem 1.2rem 1.2rem" },
  tags: { display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "8px" },
  tag: {
    fontSize: "0.7rem",
    fontWeight: "500",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
    padding: "3px 9px",
    borderRadius: "100px",
    background: "#FBF4E9",
    color: "#7A8C6E",
    border: "1px solid #EFE1C8",
  },
  name: {
    fontFamily: "Georgia, serif",
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#2C1810",
    lineHeight: 1.3,
    marginBottom: "6px",
  },
  meta: { fontSize: "0.8rem", color: "#6B3D2E" },
};
