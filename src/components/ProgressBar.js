export default function ProgressBar({ value, max, label }) {
  const safeMax = max || 1;
  const percent = Math.min(100, Math.round((value / safeMax) * 100));

  return (
    <div>
      <div className="muted" style={{ marginBottom: "8px", fontSize: "13px" }}>
        {label} - {value}/{max} ({percent}%)
      </div>
      <div className="progress">
        <div className="bar" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
