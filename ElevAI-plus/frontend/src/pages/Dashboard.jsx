import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layout/DashboardLayout";
import KpiCard from "../components/KpiCard";
import LineChart from "../components/LineChart";
import RadarCard from "../components/RadarCard";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
  const userId = localStorage.getItem("user_id");

  if (!userId) {
    navigate("/");
    return;
  }

  Promise.all([
    fetch(`http://127.0.0.1:8000/data/dashboard/${userId}`).then(res => {
      if (!res.ok) throw new Error("Erreur API dashboard");
      return res.json();
    }),
    fetch(`http://127.0.0.1:8000/analysis/${userId}`).then(res => {
      if (!res.ok) throw new Error("Erreur API analysis");
      return res.json();
    }),
  ])
    .then(([dashboardData, analysisData]) => {
      setData({
        ...dashboardData,
        score: analysisData.score_ml, // ✅ on écrase score par le score ML
      });
    })
    .catch(() => navigate("/"));
}, [navigate]);


  if (!data) {
    return (
      <DashboardLayout>
        <p>Chargement du dashboard...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* KPI */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 20,
        }}
      >
        <KpiCard title="Score global" value={data.score} />
        <KpiCard title="Stress" value={data.stress_0_5} />
        <KpiCard title="Sommeil (h)" value={data.sommeil_h} />
        <KpiCard title="Pas" value={data.pas} />
      </div>

      {/* Charts */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 30,
          marginTop: 30,
        }}
      >
        <LineChart />
        <RadarCard
          values={{
            sommeil_h: data.sommeil_h,
    sport_min: data.sport_min,
    stress_0_5: data.stress_0_5,
    humeur_0_5: data.humeur_0_5,
    pas: data.pas,
          }}
        />
      </div>
    </DashboardLayout>
  );
}
