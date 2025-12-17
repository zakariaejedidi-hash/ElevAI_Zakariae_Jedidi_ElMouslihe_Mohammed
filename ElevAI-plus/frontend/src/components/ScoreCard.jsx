
export default function ScoreCard({ score }) {
  return (
    <div className="card" style={{ width: "260px" }}>
      <h3>Score global</h3>
      <p style={{ fontSize: "48px", marginTop: "10px" }}>{score}</p>
      <p>Bon équilibre</p>
    </div>
  );
}
