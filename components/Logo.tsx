export function Logo({ size = 40 }: { size?: number }) {
  const s = size;
  return (
    <div
      style={{
        width: s, height: s,
        borderRadius: s * 0.28,
        background: "linear-gradient(135deg, #7C3AED, #EC4899)",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 8px 24px rgba(124,58,237,0.35)",
      }}
      aria-label="Roamr logo"
    >
      <span
        style={{
          color: "#fff",
          fontWeight: 900,
          fontSize: s * 0.5,
          letterSpacing: -0.5,
          lineHeight: 1,
        }}
      >
        R
      </span>
    </div>
  );
}
