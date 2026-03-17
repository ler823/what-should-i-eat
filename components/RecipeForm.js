"use client";

import { useState, useRef } from "react";
import { createClient } from "@/utils/supabase/client";
import { createRecipe, updateRecipe } from "@/app/actions";

const emptyIngredient = () => ({ quantity: "", unit: "", name: "" });

export default function RecipeForm({ recipe }) {
  const isEditing = !!recipe;
  const [tags, setTags] = useState(recipe?.tags || []);
  const [tagInput, setTagInput] = useState("");
  const [photoPreview, setPhotoPreview] = useState(recipe?.photo_url || "");
  const [uploading, setUploading] = useState(false);
  const [photoUrl, setPhotoUrl] = useState(recipe?.photo_url || "");
  const [ingredients, setIngredients] = useState(
    recipe?.ingredients?.length ? recipe.ingredients : [emptyIngredient()],
  );
  const fileRef = useRef();

  // ── Photo ──
  async function handlePhotoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const ext = file.name.split(".").pop();
    const path = `${user.id}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage
      .from("recipe-photos")
      .upload(path, file);
    if (!error) {
      const { data } = supabase.storage
        .from("recipe-photos")
        .getPublicUrl(path);
      setPhotoUrl(data.publicUrl);
      setPhotoPreview(data.publicUrl);
    }
    setUploading(false);
  }

  // ── Ingredients ──
  function updateIngredient(index, field, value) {
    setIngredients((prev) =>
      prev.map((ing, i) => (i === index ? { ...ing, [field]: value } : ing)),
    );
  }

  function addIngredient() {
    setIngredients((prev) => [...prev, emptyIngredient()]);
  }

  function removeIngredient(index) {
    if (ingredients.length === 1) return; // always keep at least one row
    setIngredients((prev) => prev.filter((_, i) => i !== index));
  }

  // ── Tags ──
  function handleTagKey(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const val = e.target.value.trim().replace(/,$/, "");
      if (val && !tags.includes(val)) setTags([...tags, val]);
      setTagInput("");
    } else if (e.key === "Backspace" && !tagInput && tags.length) {
      setTags(tags.slice(0, -1));
    }
  }

  // ── Submit ──
  async function handleSubmit(formData) {
    const cleanedIngredients = ingredients.filter((ing) => ing.name.trim());
    formData.set("photo_url", photoUrl);
    formData.set("tags", tags.join(","));
    formData.set("ingredients", JSON.stringify(cleanedIngredients));
    if (isEditing) {
      await updateRecipe(recipe.id, formData);
    } else {
      await createRecipe(formData);
    }
  }

  return (
    <div style={s.page}>
      <div style={s.card}>
        <h1 style={s.title}>{isEditing ? "Edit Recipe" : "New Recipe"}</h1>

        <form action={handleSubmit} style={s.form}>
          {/* Name */}
          <div style={s.field}>
            <label style={s.label}>Recipe Name *</label>
            <input
              name="name"
              type="text"
              required
              defaultValue={recipe?.name || ""}
              style={s.input}
              placeholder="e.g. Spaghetti Carbonara"
            />
          </div>

          {/* Photo */}
          <div style={s.field}>
            <label style={s.label}>Photo</label>
            <div style={s.uploadArea} onClick={() => fileRef.current.click()}>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handlePhotoUpload}
              />
              {photoPreview ? (
                <img src={photoPreview} alt="preview" style={s.preview} />
              ) : (
                <div
                  style={{
                    textAlign: "center",
                    color: "#6B3D2E",
                    opacity: 0.6,
                  }}
                >
                  <p style={{ fontSize: "1.8rem" }}>📷</p>
                  <p style={{ fontSize: "0.85rem" }}>
                    {uploading ? "Uploading…" : "Click to upload a photo"}
                  </p>
                </div>
              )}
            </div>
            <input
              type="url"
              placeholder="Or paste an image URL…"
              style={{ ...s.input, marginTop: "8px" }}
              value={photoUrl.startsWith("http") ? photoUrl : ""}
              onChange={(e) => {
                setPhotoUrl(e.target.value);
                setPhotoPreview(e.target.value);
              }}
            />
          </div>

          {/* Ingredients */}
          <div style={s.field}>
            <label style={s.label}>Ingredients</label>
            <div style={s.ingList}>
              {/* Column headers */}
              <div style={s.ingHeader}>
                <span style={{ ...s.headerLabel, width: "80px" }}>Qty</span>
                <span style={{ ...s.headerLabel, width: "120px" }}>Unit</span>
                <span style={{ ...s.headerLabel, flex: 1 }}>Ingredient</span>
              </div>

              {ingredients.map((ing, i) => (
                <div key={i} style={s.ingRow}>
                  <input
                    style={{ ...s.ingInput, width: "80px" }}
                    placeholder="1"
                    value={ing.quantity}
                    onChange={(e) =>
                      updateIngredient(i, "quantity", e.target.value)
                    }
                  />
                  <input
                    style={{ ...s.ingInput, width: "120px" }}
                    placeholder="oz"
                    value={ing.unit}
                    onChange={(e) =>
                      updateIngredient(i, "unit", e.target.value)
                    }
                  />
                  <input
                    style={{ ...s.ingInput, flex: 1 }}
                    placeholder="soy sauce"
                    value={ing.name}
                    onChange={(e) =>
                      updateIngredient(i, "name", e.target.value)
                    }
                  />
                  <button
                    type="button"
                    onClick={() => removeIngredient(i)}
                    style={s.removeBtn}
                    title="Remove"
                  >
                    ✕
                  </button>
                </div>
              ))}

              <button type="button" onClick={addIngredient} style={s.addIngBtn}>
                + Add ingredient
              </button>
            </div>
          </div>

          {/* Process */}
          <div style={s.field}>
            <label style={s.label}>Method / Process</label>
            <textarea
              name="process"
              style={{ ...s.textarea, minHeight: "160px" }}
              defaultValue={recipe?.process || ""}
              placeholder="Step-by-step instructions…"
            />
          </div>

          {/* Tips */}
          <div style={s.field}>
            <label style={s.label}>
              Pro Tips <span style={s.optional}>(optional)</span>
            </label>
            <textarea
              name="tips"
              style={{ ...s.textarea, minHeight: "80px" }}
              defaultValue={recipe?.tips || ""}
              placeholder="Insider tips that make this dish shine…"
            />
          </div>

          {/* Tags */}
          <div style={s.field}>
            <label style={s.label}>Tags</label>
            <div style={s.tagWrap}>
              {tags.map((t, i) => (
                <span key={t} style={s.pill}>
                  {t}
                  <button
                    type="button"
                    onClick={() => setTags(tags.filter((_, j) => j !== i))}
                    style={s.pillX}
                  >
                    ✕
                  </button>
                </span>
              ))}
              <input
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKey}
                placeholder={tags.length ? "" : "Type a tag, press Enter…"}
                style={s.tagInput}
              />
            </div>
          </div>

          {/* Links */}
          <div style={s.half}>
            <div style={s.field}>
              <label style={s.label}>
                Instagram URL <span style={s.optional}>(optional)</span>
              </label>
              <input
                name="instagram_url"
                type="url"
                style={s.input}
                defaultValue={recipe?.instagram_url || ""}
                placeholder="https://instagram.com/p/…"
              />
            </div>
            <div style={s.field}>
              <label style={s.label}>
                YouTube URL <span style={s.optional}>(optional)</span>
              </label>
              <input
                name="youtube_url"
                type="url"
                style={s.input}
                defaultValue={recipe?.youtube_url || ""}
                placeholder="https://youtu.be/…"
              />
            </div>
          </div>

          <div style={s.footer}>
            <a
              href={isEditing ? `/recipes/${recipe.id}` : "/"}
              style={s.cancel}
            >
              Cancel
            </a>
            <button type="submit" style={s.submit} disabled={uploading}>
              {uploading
                ? "Uploading photo…"
                : isEditing
                  ? "Save Changes"
                  : "Save Recipe"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const s = {
  page: { minHeight: "100vh", background: "#FBF4E9", padding: "2rem" },
  card: {
    background: "#FFFDF8",
    border: "1.5px solid #EFE1C8",
    borderRadius: "20px",
    padding: "2rem",
    maxWidth: "680px",
    margin: "0 auto",
    boxShadow: "0 4px 24px rgba(44,24,16,0.08)",
  },
  title: {
    fontFamily: "Georgia, serif",
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#2C1810",
    marginBottom: "2rem",
  },
  form: { display: "flex", flexDirection: "column", gap: "1.4rem" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: {
    fontSize: "0.75rem",
    fontWeight: "500",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#6B3D2E",
  },
  optional: {
    fontWeight: "300",
    textTransform: "none",
    letterSpacing: 0,
    fontSize: "0.75rem",
  },
  input: {
    padding: "10px 14px",
    border: "1.5px solid #EFE1C8",
    borderRadius: "10px",
    fontSize: "0.95rem",
    background: "#FBF4E9",
    color: "#2C1810",
    outline: "none",
    fontFamily: "inherit",
    width: "100%",
  },
  textarea: {
    padding: "10px 14px",
    border: "1.5px solid #EFE1C8",
    borderRadius: "10px",
    fontSize: "0.95rem",
    background: "#FBF4E9",
    color: "#2C1810",
    outline: "none",
    fontFamily: "inherit",
    width: "100%",
    minHeight: "120px",
    lineHeight: 1.6,
    resize: "vertical",
  },
  uploadArea: {
    border: "2px dashed #EFE1C8",
    borderRadius: "12px",
    padding: "2rem",
    cursor: "pointer",
    background: "#FBF4E9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "120px",
    overflow: "hidden",
  },
  preview: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  // Ingredients
  ingList: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    background: "#FBF4E9",
    border: "1.5px solid #EFE1C8",
    borderRadius: "12px",
    padding: "12px",
  },
  ingHeader: {
    display: "flex",
    gap: "8px",
    paddingBottom: "6px",
    borderBottom: "1px solid #EFE1C8",
    marginBottom: "2px",
  },
  headerLabel: {
    fontSize: "0.68rem",
    fontWeight: "500",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#6B3D2E",
    opacity: 0.7,
  },
  ingRow: { display: "flex", gap: "8px", alignItems: "center" },
  ingInput: {
    padding: "8px 10px",
    border: "1.5px solid #EFE1C8",
    borderRadius: "8px",
    fontSize: "0.9rem",
    background: "#FFFDF8",
    color: "#2C1810",
    outline: "none",
    fontFamily: "inherit",
  },
  removeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#6B3D2E",
    fontSize: "0.8rem",
    padding: "4px 6px",
    opacity: 0.5,
    flexShrink: 0,
  },
  addIngBtn: {
    background: "none",
    border: "1.5px dashed #EFE1C8",
    borderRadius: "8px",
    padding: "7px",
    fontSize: "0.85rem",
    color: "#6B3D2E",
    cursor: "pointer",
    fontFamily: "inherit",
    marginTop: "4px",
    transition: "all 0.15s",
  },
  // Tags
  tagWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    padding: "8px 10px",
    border: "1.5px solid #EFE1C8",
    borderRadius: "10px",
    background: "#FBF4E9",
    minHeight: "44px",
    alignItems: "center",
  },
  pill: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    padding: "3px 8px 3px 10px",
    borderRadius: "100px",
    background: "#EFE1C8",
    color: "#2C1810",
    fontSize: "0.8rem",
    fontWeight: "500",
  },
  pillX: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#6B3D2E",
    fontSize: "0.8rem",
    padding: 0,
  },
  tagInput: {
    border: "none",
    background: "transparent",
    outline: "none",
    fontSize: "0.9rem",
    fontFamily: "inherit",
    color: "#2C1810",
    minWidth: "120px",
    flex: 1,
  },
  half: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" },
  footer: {
    display: "flex",
    gap: "10px",
    justifyContent: "flex-end",
    paddingTop: "1rem",
    borderTop: "1.5px solid #EFE1C8",
  },
  cancel: {
    padding: "10px 20px",
    border: "1.5px solid #EFE1C8",
    borderRadius: "100px",
    color: "#6B3D2E",
    textDecoration: "none",
    fontSize: "0.875rem",
    fontWeight: "500",
  },
  submit: {
    padding: "10px 24px",
    background: "#C1440E",
    color: "white",
    border: "none",
    borderRadius: "100px",
    fontFamily: "inherit",
    fontSize: "0.9rem",
    fontWeight: "500",
    cursor: "pointer",
  },
};
