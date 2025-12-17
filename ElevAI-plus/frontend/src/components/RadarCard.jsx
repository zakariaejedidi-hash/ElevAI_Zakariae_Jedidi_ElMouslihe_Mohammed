import React from "react";
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

/**
 * Normalisation VISUELLE uniquement (0–10)
 * Les données réelles restent inchangées ailleurs
 */
function normalize(values) {
  return [
    Math.min((values.sommeil_h / 8) * 10, 10),        // 8h = optimal
    Math.min((values.sport_min / 60) * 10, 10),      // 60 min = optimal
    Math.min((values.pas / 10000) * 10, 10),         // 10k pas = optimal
    (values.humeur_0_5 / 5) * 10,                     // 0–5 → 0–10
    (5 - values.stress_0_5) / 5 * 10                  // stress inversé
  ];
}

export default function RadarCard({ values }) {
  if (!values) return null;

  const radarValues = normalize(values);

  const data = {
    labels: ["Sommeil", "Sport", "Pas", "Humeur", "Stress"],
    datasets: [
      {
        label: "Profil du jour (normalisé)",
        data: radarValues,
        backgroundColor: "rgba(0,198,255,0.25)",
        borderColor: "#00c6ff",
        borderWidth: 2,
        pointBackgroundColor: "#00c6ff",
      },
    ],
  };

  const options = {
    scales: {
      r: {
        beginAtZero: true,
        max: 10,
        ticks: { stepSize: 2 },
      },
    },
    plugins: {
      legend: { position: "top" },
    },
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.06)",
      }}
    >
      <h3>Profil du jour (vue synthétique)</h3>
      <Radar data={data} options={options} />
    </div>
  );
}
