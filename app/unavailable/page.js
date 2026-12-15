// TEMPORARY: shown to every visitor while the site is switched off.
// To bring the site back, set SITE_OFFLINE = false in middleware.js (this page can stay).
export const metadata = {
  title: "Website currently unavailable",
  robots: { index: false, follow: false },
};

export default function Unavailable() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        textAlign: "center",
        background: "#f3e9d7",
        color: "#2a211b",
        fontFamily: "Manrope, system-ui, sans-serif",
      }}
    >
      <div>
        <h1 style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 400, fontSize: "clamp(28px, 5vw, 44px)", margin: "0 0 12px" }}>
          Website currently unavailable
        </h1>
        <p style={{ fontSize: "17px", color: "#5f5349", margin: 0 }}>
          This website is temporarily unavailable. Please check back later.
        </p>
      </div>
    </div>
  );
}
