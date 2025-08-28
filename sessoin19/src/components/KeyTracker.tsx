import React, { useEffect, useState } from "react";

export default function KeyTracker() {
  const [lastKey, setLastKey] = useState<string>("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setLastKey(e.key);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h2>⌨️ Phím bạn vừa nhấn:</h2>
      <div
        style={{
          fontSize: "3rem",
          fontWeight: "bold",
          padding: "20px 40px",
          border: "2px dashed #555",
          borderRadius: 12,
          background: "#000000ff",
        }}
      >
        {lastKey ? `[ ${lastKey.toUpperCase()} ]` : "Chưa có phím nào"}
      </div>
    </div>
  );
}
