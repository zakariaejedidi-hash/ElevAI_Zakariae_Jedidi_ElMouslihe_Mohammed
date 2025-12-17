import React, { useEffect, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";

const thStyle = {
  padding: "14px",
  textAlign: "left",
  fontWeight: "600",
  color: "#555",
  borderBottom: "1px solid #e0e0e0"
};

const tdStyle = {
  padding: "14px",
  borderBottom: "1px solid #eee",
  color: "#333"
};

export default function History() {
  const [data, setData] = useState([]);
  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/data/history/${userId}`)
      .then((res) => res.json())
      .then(setData);
  }, [userId]);

  return (
    <DashboardLayout>
      <h2 style={{ marginBottom: "20px", fontWeight: "600" }}>
        📅 Historique
      </h2>

      {data.length === 0 ? (
        <p style={{ color: "#777" }}>Aucune donnée enregistrée.</p>
      ) : (
        <div
          style={{
            background: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            overflow: "hidden"
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "14px"
            }}
          >
            <thead>
              <tr style={{ background: "#f4f6f8" }}>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Score</th>
                <th style={thStyle}>Sommeil (h)</th>
                <th style={thStyle}>Pas</th>
                <th style={thStyle}>Sport (min)</th>
              </tr>
            </thead>

            <tbody>
              {data.map((d, index) => (
                <tr
                  key={d.id}
                  style={{
                    background: index % 2 === 0 ? "#ffffff" : "#fafafa",
                    transition: "background 0.2s"
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#eef4ff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background =
                      index % 2 === 0 ? "#ffffff" : "#fafafa")
                  }
                >
                  <td style={tdStyle}>{d.date}</td>
                  <td style={{ ...tdStyle, fontWeight: "600" }}>{d.score}</td>
                  <td style={tdStyle}>{d.sommeil_h}</td>
                  <td style={tdStyle}>{d.pas}</td>
                  <td style={tdStyle}>{d.sport_min}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardLayout>
  );
}
