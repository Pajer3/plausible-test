export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>Plausible Test</h1>
      <p style={{ fontSize: "1.25rem", color: "#555" }}>
        Simple Next.js app for analytics testing.
      </p>
    </main>
  );
}
