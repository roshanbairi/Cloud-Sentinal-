function MetricCard({ title, value, unit, status }) {
  return (
    <div className="metric-card">
      <p className="metric-title">{title}</p>

      <h2>
        {value}
        <span>{unit}</span>
      </h2>

      <p className="metric-status">{status}</p>
    </div>
  );
}

export default MetricCard;