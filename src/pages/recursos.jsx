const videos = [
  { id: "MXf-YGQr6jI", title: "Privacidad en redes", desc: "Cómo proteger tu información personal" },
  { id: "BlBPsk_jzB4", title: "¿Con quién hablamos en redes?", desc: "Peligros de contactar desconocidos" },
  { id: "tch4ShnGwd0", title: "Grooming", desc: "Qué es y cómo identificarlo" },
  { id: "BywUprtycCI", title: "Grooming y prevención", desc: "Consejos prácticos" },
  { id: "GRfQnuDKRsA", title: "Ciberbullying", desc: "Identificación y actuación" },
  { id: "SEC_dOWFN5M", title: "Ciberacoso en juegos", desc: "Medios digitales y acoso" },
  { id: "utPbHqC4GXg", title: "Suplantación de identidad", desc: "Cómo protegerte" },
  { id: "6teBKEiZmUU", title: "Suplantación (casos reales)", desc: "Ejemplos y prevención" },
  { id: "e4pDvpacjTo", title: "Educar para cuidarse", desc: "Para padres y tutores" },
  { id: "NieMfJu-V2c", title: "Respeto en redes", desc: "Convivencia digital responsable" }
];

const guias = [
  { 
    title: "Guía general: Cuidando a quien nos cuida", 
    url: "https://farmaceuticosmundi.org/guia-educativa-cuidando-a-quien-nos-cuida/",
    desc: "Recursos educativos sobre seguridad en redes"
  },
  { 
    title: "Grooming - Con Vos en la Web", 
    url: "https://www.argentina.gob.ar/justicia/convosenlaweb/situaciones/grooming",
    desc: "Información oficial del gobierno argentino"
  },
  { 
    title: "Exposición en redes - UNICEF", 
    url: "https://www.unicef.org/argentina/comunicados-prensa/ojota-el-spot-de-unicef-e-inadi-que-reflexiona-sobre-las-cosas-que-no-debemos-compartir",
    desc: "Reflexión sobre lo que compartimos"
  },
  { 
    title: "Ciberacoso - UNICEF", 
    url: "https://www.unicef.org/es/end-violence/ciberacoso-que-es-y-como-detenerlo",
    desc: "Qué es y cómo detenerlo"
  }
];

export default function Recursos() {
  return (
    <div>
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">Recursos Educativos</h1>
        <p className="section-subtitle">Material validado para conciencientizarse, educar y protegerse en el entorno digital</p>
      </div>
      <h2 className="section-title mb-4">Videos por Temática</h2>
      <div className="row g-4 mb-5">
        {videos.map((v, i) => (
          <div className="col-md-6 col-lg-4" key={i}>
            <div className="card h-100 border-0 shadow-sm vertical-accent risk-card">
              <div className="ratio ratio-16x9">
                <iframe src={`https://www.youtube.com/embed/${v.id}`} title={v.title} allowFullScreen loading="lazy"></iframe>
              </div>
              <div className="card-body">
                <h5 className="card-title fw-semibold">{v.title}</h5>
                <p className="card-text text-muted small">{v.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title mb-4">Guías Oficiales</h2>
      <div className="row g-3">
        {guias.map((g, i) => (
          <div className="col-md-6" key={i}>
            <div className="card border-0 shadow-sm h-100 vertical-accent">
              <div className="card-body">
                <h5 className="card-title fw-semibold">{g.title}</h5>
                <p className="card-text text-muted">{g.desc}</p>
                <a href={g.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary">
                  Abrir guía →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}