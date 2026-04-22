import { Link } from "react-router-dom";
import { useState } from "react";

const riesgosHome = [
  { 
    title: "Ciberbullying", 
    desc: "Acoso repetido a través de pantallas que afecta la autoestima y el rendimiento escolar.", 
    importancia: "Alta",
    icon: "bi bi-exclamation-octagon", // 🔴
    tags: ["Redes", "Juegos", "Mensajes"]
  },
  { 
    title: "Grooming", 
    desc: "Adultos que se hacen pasar por jóvenes o figuras de confianza para manipular o solicitar contenido íntimo.", 
    importancia: "Alta",
    icon: "bi bi-person-bounding-box", // ⚠️
    tags: ["Chat", "Redes", "Videojuegos"]
  },
  { 
    title: "Phishing", 
    desc: "Sitios o mensajes falsos que imitan marcas conocidas para robar contraseñas, datos o identidad digital.", 
    importancia: "Media",
    icon: "bi bi-fish", // 🎣
    tags: ["Email", "SMS", "Sitios web"]
  },
];

export default function Home() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div>
      {/* HERO */}
      <section className="hero-section text-center">
        <div className="container hero-content">
          <div className="hero-badge mx-auto mb-4">
            <i className="bi bi-shield-check icon-pro"></i>
            <span>Educación digital para jóvenes</span>
          </div>
          
          <h1 className="mb-3">Navegá seguro, crecé informado</h1>
          
          <p className="lead mx-auto mb-4 text-white-50" style={{ maxWidth: "700px" }}>
            Información clara y realista para identificar riesgos, configurar tu privacidad 
            y usar internet con responsabilidad. Sin alarmismo, con herramientas concretas.
          </p>
          
          <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
            <Link to="/info" className="btn btn-sr-primary btn-lg px-5">
              <i className="bi bi-search icon-pro"></i> Explorar riesgos
            </Link>
            <button onClick={() => setShowVideo(true)} className="btn btn-sr-outline btn-lg px-5">
              <i className="bi bi-play-circle icon-pro"></i> Ver video educativo
            </button>
          </div>
          
          {/* Stats */}
          <div className="row mt-5 pt-4 justify-content-center">
            <div className="col-6 col-md-3 mb-3">
              <div className="text-white">
                <div className="display-4 fw-bold text-info">7+</div>
                <div className="small opacity-75">Riesgos explicados</div>
              </div>
            </div>
            <div className="col-6 col-md-3 mb-3">
              <div className="text-white">
                <div className="display-4 fw-bold text-warning">10</div>
                <div className="small opacity-75">Videos educativos</div>
              </div>
            </div>
            <div className="col-6 col-md-3 mb-3">
              <div className="text-white">
                <div className="display-4 fw-bold text-success">100%</div>
                <div className="small opacity-75">Gratis y seguro</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RIESGOS */}
      <section className="py-5 my-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">Peligros digitales que debés conocer</h2>
            <p className="section-subtitle">Información realista, basada en INCIBE, UNICEF y Childnet</p>
          </div>
          
          <div className="row g-4">
            {riesgosHome.map((r, i) => (
              <div className="col-md-4" key={i}>
                <div className="card h-100 border-0 shadow-lg vertical-accent risk-card">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <i className={`${r.icon} icon-pro lg text-${r.importancia === "Alta" ? "danger" : "warning"}`}></i>
                      <span className={`badge ${r.importancia === "Alta" ? "bg-danger-subtle text-danger" : "bg-warning-subtle text-warning"} border px-3 py-2 rounded-pill fw-bold`}>
                        Importancia: {r.importancia.toUpperCase()}
                      </span>
                    </div>
                    <h3 className="h5 fw-bold mb-3">{r.title}</h3>
                    <p className="text-muted mb-3">{r.desc}</p>
                    <div className="d-flex flex-wrap gap-2 mb-4">
                      {r.tags.map((t, j) => (
                        <span key={j} className="badge bg-light text-dark border px-2 py-1">{t}</span>
                      ))}
                    </div>
                    <Link to="/info" className="btn btn-outline-primary w-100">
                      Leer más <i className="bi bi-arrow-right ms-1"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE NOSOTROS */}
      <section className="py-5 my-5 bg-white rounded-4 shadow-sm">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 mb-3">
                <i className="bi bi-bullseye me-1"></i> Nuestra Misión
              </span>
              <h2 className="section-title mb-3">
                Trabajamos para hacer de internet un lugar <span className="gradient-text">seguro</span>
              </h2>
              <p className="lead text-muted mb-4">
                SafeRed es una plataforma educativa que busca informar, prevenir y concientizar sobre los riesgos digitales.
              </p>
              <p className="text-secondary mb-4">
                Nos basamos en las recomendaciones de <strong>INCIBE, UNICEF, Childnet y NetSmartz</strong> para brindar 
                información realista y práctica. No buscamos prohibir la tecnología, sino empoderar a jóvenes, padres y docentes 
                con herramientas para navegar con confianza.
              </p>
            </div>
            <div className="col-lg-6 text-center">
              <img 
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80" 
                alt="Jóvenes usando internet de forma segura" 
                className="img-fluid rounded-4 shadow-lg"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* MODAL VIDEO */}
      {showVideo && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,0.8)" }} onClick={() => setShowVideo(false)}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0">
              <div className="modal-header border-0">
                <h5 className="modal-title fw-bold"><i className="bi bi-play-btn me-2"></i>Video Educativo</h5>
                <button type="button" className="btn-close" onClick={() => setShowVideo(false)}></button>
              </div>
              <div className="modal-body p-0">
                <div className="ratio ratio-16x9">
                  <iframe src="https://www.youtube.com/embed/tch4ShnGwd0" title="Video" allowFullScreen></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}