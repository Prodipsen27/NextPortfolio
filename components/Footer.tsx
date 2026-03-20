// components/Footer.tsx
export default function Footer() {
  return (
    <footer style={{
      textAlign:    "center",
      padding:      "32px 24px",
      borderTop:    "1px solid rgba(0,212,255,0.07)",
      fontSize:     11,
      letterSpacing: "0.25em",
      textTransform: "uppercase",
      color:        "rgba(255,255,255,0.15)",
      position:     "relative",
      zIndex:       10,
    }}>
      Crafted with precision by{" "}
      <span style={{ color: "var(--accent)" }}>Prodip Sengupta</span>
      {" "}·{" "}© {new Date().getFullYear()}
    </footer>
  );
}