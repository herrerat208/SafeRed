export default function Card({ title, text, nivel, tags = [], advice = "", videoId = null, accent = "horizontal" }) {
  const config = {
    "Alto": { color: "danger", bg: "bg-danger-subtle", text: "text-danger", icon: "🔴", label: "ALTO RIESGO" },
    "Medio": { color: "warning", bg: "bg-warning-subtle", text: "text-warning", icon: "🟡", label: "RIESGO MEDIO" },
    "Bajo": { color: "success", bg: "bg-success-subtle", text: "text-success", icon: "🟢", label: "RIESGO BAJO" }
  };
  const style = config[nivel] || config["Medio"];

  return (
    <div className={`card h-100 border-0 shadow-lg risk-card ${accent === "vertical" ? "vertical-accent" : ""}`}>
      {accent !== "vertical" && (
        <div className={`position-absolute top-0 start-0 w-100 ${style.bg}`} style={{ height: "4px" }}></div>
      )}
      
      <div className="card-body p-4">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <h5 className="card-title mb-0" style={{ fontSize: "1.25rem", fontWeight: "700", color: "#1e293b" }}>
            {title}
          </h5>
          <span className={`badge ${style.bg} ${style.text} border px-2 py-1 rounded-pill`}>
            {style.icon} {style.label}
          </span>
        </div>
        <p className="card-text mt-2" style={{ color: "#475569", fontSize: "0.95rem", lineHeight: "1.6" }}>
          {text}
        </p>
        {tags.length > 0 && (
          <div className="d-flex flex-wrap gap-2 mb-3 mt-3">
            {tags.map((t, i) => (
              <span key={i} className="badge bg-light text-dark border small" style={{ color: "#475569" }}>
                {t}
              </span>
            ))}
          </div>
        )}
        {advice && (
          <div className={`alert ${style.bg} border-0 rounded-3 p-3 mt-3`}>
            <strong className={style.text}>💡 Tip:</strong> <span style={{ color: "#334155" }}>{advice}</span>
          </div>
        )}
        {videoId && (
          <div className="mt-4">
            <div className="ratio ratio-16x9 rounded-3 overflow-hidden shadow-sm">
              <iframe 
                src={`https://www.youtube.com/embed/${videoId}`} 
                title={title} 
                allowFullScreen 
                loading="lazy"
                style={{ borderRadius: "8px" }}
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}