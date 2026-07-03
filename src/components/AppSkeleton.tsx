"use client";

export function AppSkeleton() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f0b1a",
        color: "#ffffff",
        padding: "56px 20px 20px",
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif',
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 9999,
            background: "linear-gradient(135deg, #7b2ff7, #ff6a00)",
          }}
        />
        <div>
          <p style={{ margin: 0, fontWeight: 700, fontSize: 18 }}>Sensible</p>
          <p style={{ margin: 0, fontSize: 12, color: "#7a7194" }}>Loading…</p>
        </div>
      </div>
      <div
        style={{
          height: 280,
          borderRadius: 16,
          background: "#1b1230",
          border: "1px solid #2e1f4d",
          marginBottom: 16,
        }}
      />
      <div
        style={{
          height: 56,
          borderRadius: 9999,
          background: "#24163f",
          border: "1px solid #2e1f4d",
        }}
      />
    </div>
  );
}
