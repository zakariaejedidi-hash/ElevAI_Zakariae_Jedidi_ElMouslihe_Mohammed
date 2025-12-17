import React from "react";

export default function KpiCard({ title, value, trend, color }) {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.06)",
        width: "220px",
      }}
    >
      <p style={{ color: "#6b7280", fontSize: "14px" }}>{title}</p>
      <h2 style={{ margin: "10px 0" }}>{value}</h2>
      <p style={{ color }}>{trend}</p>
    </div>
  );
}
