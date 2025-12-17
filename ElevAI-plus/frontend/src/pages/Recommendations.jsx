import React, { useEffect, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";

export default function Recommendations() {
  const [data, setData] = useState(null);
  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/recommendations/${userId}`)
      .then(res => res.json())
      .then(setData);
  }, [userId]);

  if (!data) {
    return (
      <DashboardLayout>
        <p>Chargement...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1>Recommandations personnalisées</h1>

      {data.recommendations.length === 0 ? (
        <p>Aucune recommandation disponible.</p>
      ) : (
        data.recommendations.map((rec, index) => (
          <div key={index} style={card}>
            <h3>{rec.label}</h3>
            <p><b>Valeur :</b> {rec.value}</p>
            <p>{rec.message}</p>
            <span style={badge(rec.status)}>{rec.status}</span>
          </div>
        ))
      )}
    </DashboardLayout>
  );
}

const card = {
  background: "#fff",
  padding: "20px",
  borderRadius: "12px",
  marginBottom: "15px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
};

const badge = (status) => ({
  display: "inline-block",
  marginTop: "8px",
  padding: "5px 10px",
  borderRadius: "8px",
  color: "#fff",
  background:
    status === "bon" ? "#16a34a"
    : status === "moyen" ? "#f59e0b"
    : "#dc2626"
});
