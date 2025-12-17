import React from "react";

export default function Topbar({ toggleSidebar }) {
  return (
    <div
      style={{
        height: "60px",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <button
        onClick={toggleSidebar}
        style={{
          fontSize: "22px",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
      >
        ☰
      </button>

      <h3 style={{ marginLeft: "20px" }}>Dashboard Bien-être</h3>
    </div>
  );
}
