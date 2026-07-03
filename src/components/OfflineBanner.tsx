"use client";

import { useEffect, useState } from "react";

export function OfflineBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        padding: "10px 16px",
        background: "var(--surface-alt)",
        color: "var(--accent)",
        fontSize: 14,
        fontWeight: 600,
        textAlign: "center",
        borderBottom: "1px solid var(--border)",
      }}
    >
      You&apos;re offline — typing and keyboard dictation still work.
      <button
        type="button"
        onClick={() => window.location.reload()}
        style={{
          marginLeft: 8,
          padding: "4px 10px",
          borderRadius: 8,
          border: "1px solid var(--border)",
          background: "transparent",
          color: "var(--accent)",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Refresh
      </button>
    </div>
  );
}
