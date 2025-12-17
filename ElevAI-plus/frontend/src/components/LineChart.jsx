import React, { useEffect, useState } from "react";
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export default function LineChart() {
  const [data, setData] = useState([]);
  const userId = localStorage.getItem("user_id");

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/data/history/${userId}`)
      .then(res => res.json())
      .then(rawData => {
        const sortedData = [...rawData]
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .map((item, index) => ({
            ...item,
            dayLabel: `J${index + 1}`
          }));

        setData(sortedData);
      })
      .catch(console.error);
  }, [userId]);

  if (data.length === 0) {
    return <p>Aucune donnée de score disponible</p>;
  }

  return (
    <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}>
      <h3>Évolution du score de bien-être</h3>

      <ResponsiveContainer width="100%" height={300}>
        <RechartsLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          {/* 👉 ICI la seule modification */}
          <XAxis dataKey="dayLabel" />

          <YAxis domain={[0, 100]} />
          <Tooltip
  labelFormatter={(label, payload) => {
    if (payload && payload.length > 0) {
      return `Date : ${new Date(payload[0].payload.date).toLocaleDateString("fr-FR")}`;
    }
    return label;
  }}
/>


          <Line
            type="monotone"
            dataKey="score"
            stroke="#4f46e5"
            strokeWidth={3}
            dot={{ r: 4 }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
