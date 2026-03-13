import { signup } from "../actions";

export default async function SignupPage({ searchParams }) {
  const params = await searchParams;
  const error = params?.error;

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          my<span style={styles.accent}>recipes</span>
        </h1>
        <p style={styles.subtitle}>Create your cookbook</p>

        {error && <p style={styles.error}>{decodeURIComponent(error)}</p>}

        <form action={signup} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              name="email"
              type="email"
              required
              style={styles.input}
              placeholder="you@example.com"
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              name="password"
              type="password"
              required
              minLength={6}
              style={styles.input}
              placeholder="Min. 6 characters"
            />
          </div>
          <button type="submit" style={styles.btn}>
            Create Account
          </button>
        </form>

        <p style={styles.switch}>
          Already have an account?{" "}
          <a href="/login" style={styles.link}>
            Sign in
          </a>
        </p>
      </div>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#FBF4E9",
    padding: "1rem",
  },
  card: {
    background: "#FFFDF8",
    border: "1.5px solid #EFE1C8",
    borderRadius: "20px",
    padding: "2.5rem 2rem",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 4px 24px rgba(44,24,16,0.08)",
  },
  title: {
    fontFamily: "Georgia, serif",
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#2C1810",
    marginBottom: "0.25rem",
  },
  accent: { color: "#C1440E" },
  subtitle: { color: "#6B3D2E", fontSize: "0.9rem", marginBottom: "1.8rem" },
  error: {
    background: "#fef2f2",
    border: "1px solid #fca5a5",
    color: "#991b1b",
    borderRadius: "8px",
    padding: "0.75rem",
    fontSize: "0.85rem",
    marginBottom: "1rem",
  },
  form: { display: "flex", flexDirection: "column", gap: "1.2rem" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: {
    fontSize: "0.75rem",
    fontWeight: "500",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#6B3D2E",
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
  },
  btn: {
    background: "#C1440E",
    color: "white",
    border: "none",
    borderRadius: "100px",
    padding: "12px",
    fontSize: "0.95rem",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "0.5rem",
    fontFamily: "inherit",
  },
  switch: {
    textAlign: "center",
    marginTop: "1.5rem",
    fontSize: "0.875rem",
    color: "#6B3D2E",
  },
  link: { color: "#C1440E", textDecoration: "none", fontWeight: "500" },
};
