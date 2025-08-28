import React, { useRef, useState } from "react";

export default function RenderCounter() {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div style={{ padding: 20, maxWidth: 520, fontFamily: "sans-serif" }}>
      <h2> Component Render Counter</h2>

      <label style={{ display: "block", marginBottom: 8 }}>
        Input:
        <input
          style={{
            marginLeft: 12,
            padding: "6px 10px",
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Nhập vào đây"
        />
      </label>

      <p>Component đã render: <b>{renderCount.current}</b> lần</p>
    </div>
  );
}
