import React, { useState } from "react";

const QUOTES = [
  "Học, học nữa, học mãi.",
  "Có em là có tất cả.",
  "Tương tư khiến ta ngủ ngon hơn.",
  "Kiên trì sẽ dẫn đến thành công.",
  "Nhớ người yêu cũ."
];

export default function RandomQuote() {
  const [quote, setQuote] = useState<string>(QUOTES[0]);

  const handleNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[randomIndex]);
  };

  return (
    <div
      style={{
        maxWidth: 500,
        margin: "30px auto",
        padding: 20,
        textAlign: "center",
        borderRadius: 12,
        background: "#0e0e0eff",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h3 style={{ marginBottom: 12 }}>🧠 Câu nói truyền cảm hứng hôm nay:</h3>
      <blockquote style={{ fontStyle: "italic", marginBottom: 20 }}>
        "{quote}"
      </blockquote>

      <button
        onClick={handleNewQuote}
        style={{
          padding: "10px 16px",
          background: "#1677ff",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
  );
}
