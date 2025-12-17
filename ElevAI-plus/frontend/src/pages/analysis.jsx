import React, { useEffect, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout";

export default function Analysis() {
  const [analysis, setAnalysis] = useState(null);
  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/analysis/${userId}`)
      .then((res) => res.json())
      .then(setAnalysis)
      .catch(console.error);
  }, [userId]);

  if (!analysis || analysis.error) {
    return (
      <DashboardLayout>
        <p>Chargement des données...</p>
      </DashboardLayout>
    );
  }

  const today = analysis.inputs_today;

  return (
    <DashboardLayout>
      <h1>Analyse du bien-être (IA)</h1>

      {/* 🔹 Score ML */}
      <div style={card}>
        <h3>Résultat prédictif</h3>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={scoreCircle}>
            {analysis.score_ml}
          </div>

          <div>
            <p><strong>Niveau :</strong></p>
            <span style={badge(analysis.category)}>
              {analysis.category}
            </span>
          </div>
        </div>
      </div>

      {/* 🔹 Données du jour */}
      <div style={card}>
        <h3>Données du jour</h3>

        <div style={grid}>
          <Item label="Sommeil" value={`${today.sommeil_h} h`} />
          <Item label="Pas" value={today.pas} />
          <Item label="Sport" value={`${today.sport_min} min`} />
          <Item label="Calories" value={today.calories} />
          <Item label="Humeur" value={`${today.humeur_0_5} / 5`} />
          <Item label="Stress" value={`${today.stress_0_5} / 5`} />
          <Item label="FC repos" value={today.fc_repos} />
        </div>
      </div>

      {/* 🔹 Info méthodologique */}
      <div style={infoBox}>
        Le score est calculé à partir d’une tendance récente (jusqu’à{" "}
        <strong>{analysis.window_days} jours</strong>) afin d’améliorer la
        fiabilité de la prédiction.
      </div>
    </DashboardLayout>
  );
}

/* ---------- UI Components ---------- */

function Item({ label, value }) {
  return (
    <div style={item}>
      <span style={{ color: "#64748b", fontSize: "13px" }}>{label}</span>
      <strong style={{ fontSize: "16px" }}>{value}</strong>
    </div>
  );
}

/* ---------- Styles ---------- */

const card = {
  background: "#fff",
  padding: "24px",
  borderRadius: "16px",
  marginBottom: "20px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
  gap: "16px",
  marginTop: "10px",
};

const item = {
  background: "#f8fafc",
  padding: "14px",
  borderRadius: "12px",
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const scoreCircle = {
  width: "90px",
  height: "90px",
  borderRadius: "50%",
  background: "#2563eb",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "24px",
  fontWeight: "bold",
};

const badge = (level) => ({
  display: "inline-block",
  padding: "6px 14px",
  borderRadius: "999px",
  fontSize: "14px",
  color: "#fff",
  background:
    level === "Bon"
      ? "#16a34a"
      : level === "Moyen"
      ? "#f59e0b"
      : "#dc2626",
});

const infoBox = {
  marginTop: "10px",
  background: "#eef2ff",
  padding: "14px",
  borderRadius: "12px",
  fontSize: "14px",
  color: "#1e3a8a",
};
