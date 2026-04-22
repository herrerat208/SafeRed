import Card from "../components/Card";

const risks = [
  { id: "grooming", title: "Grooming", desc: "Un adulto se hace pasar por alguien de confianza para ganar tu confianza y obtener información íntima, imágenes o encuentros personales.", level: "Alto", tags: ["Chat", "Redes sociales", "Videojuegos"], advice: "Nunca compartas fotos íntimas ni aceptes encuentros con personas que solo conocés online.", videoId: "tch4ShnGwd0" },
  { id: "ciberbullying", title: "Ciberbullying", desc: "Acoso repetido a través de pantallas: insultos, burlas, exclusión de grupos o difusión de información privada para dañar a alguien.", level: "Alto", tags: ["Redes", "Juegos online", "Mensajería"], advice: "No respondas al agresor. Guardá pruebas (capturas) y pedí ayuda.", videoId: "GRfQnuDKRsA" },
  { id: "sexting", title: "Sexting y Sextorsión", desc: "Compartir imágenes íntimas propias o ajenas. Si alguien las usa para amenazarte o extorsionarte, es un delito.", level: "Alto", tags: ["Mensajería privada", "Redes", "Presión de pareja"], advice: "Una vez que enviás una imagen, perdés el control sobre ella. Pensalo dos veces." },
  { id: "phishing", title: "Phishing", desc: "Mensajes, emails o sitios falsos que imitan marcas conocidas para robar tus contraseñas o datos personales.", level: "Medio", tags: ["Email", "SMS", "Sitios web"], advice: "Nunca hagas clic en enlaces sospechosos. Verificá siempre la URL." },
  { id: "suplantacion", title: "Suplantación de Identidad", desc: "Alguien crea un perfil falso con tus datos o fotos para hacerse pasar por vos, dañar tu reputación o contactar a tus amigos.", level: "Medio", tags: ["Redes sociales", "Juegos", "Foros"], advice: "Usá contraseñas únicas y activá la verificación en dos pasos.", videoId: "utPbHqC4GXg" },
  { id: "privacidad", title: "Privacidad y Datos Personales", desc: "Compartir información personal (dirección, escuela, rutinas) puede exponerte a riesgos. Los datos que subís a internet pueden quedarse ahí para siempre.", level: "Medio", tags: ["Redes", "Apps", "Formularios"], advice: "Pensá: ¿le darías esta información a un desconocido en la calle? Si no, tampoco online.", videoId: "MXf-YGQr6jI" }
];

export default function Info() {
  return (
    <div>
      <div className="text-center mb-5">
        <h1 className="page-title">Riesgos en Internet</h1>
        <p className="page-subtitle">Información clara y realista para identificar peligros digitales y saber cómo actuar.</p>
      </div>

      <div className="row g-4 mb-5">
        {risks.map((risk) => (
          <div className="col-md-6 col-lg-4" key={risk.id}>
            <Card title={risk.title} text={risk.desc} nivel={risk.level} tags={risk.tags} advice={risk.advice} videoId={risk.videoId} accent="vertical" />
          </div>
        ))}
      </div>

      <div className="content-block vertical-accent">
        <h2 className="section-heading">Consejos para navegar seguro</h2>
        <div className="row g-4">
          <div className="col-md-6">
            <h3 className="sub-heading" style={{ marginTop: 0 }}>Antes de publicar:</h3>
            <ul className="list-unstyled ps-0">
              <li className="body-text mb-2"><span className="text-label">Pensá:</span> ¿me gustaría que mi familia o futuros empleadores vean esto?</li>
              <li className="body-text mb-2"><span className="text-label">Revisá</span> quién puede ver tu publicación.</li>
              <li className="body-text mb-2"><span className="text-label">Evitá</span> compartir ubicación en tiempo real o rutinas predecibles.</li>
            </ul>
          </div>
          <div className="col-md-6">
            <h3 className="sub-heading" style={{ marginTop: 0 }}>Si algo te preocupa:</h3>
            <ul className="list-unstyled ps-0">
              <li className="body-text mb-2"><span className="text-label">Guardá pruebas:</span> capturas, enlaces, nombres de usuario.</li>
              <li className="body-text mb-2"><span className="text-label">Bloqueá y reportá</span> al usuario dentro de la plataforma.</li>
              <li className="body-text mb-2"><span className="text-label">Contale</span> a un adulto de confianza: no estás solo/a.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center mb-5">
        <h3 className="sub-heading text-center">¿Necesitás ayuda o más información?</h3>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          <a href="https://www.incibe.es/ayuda" target="_blank" rel="noopener" className="btn btn-primary">INCIBE Ayuda</a>
          <a href="https://www.argentina.gob.ar/justicia/convosenlaweb" target="_blank" rel="noopener" className="btn btn-outline-primary">Con Vos en la Web</a>
          <a href="https://www.childnet.com/young-people/secondary" target="_blank" rel="noopener" className="btn btn-outline-secondary">Childnet Resources</a>
        </div>
      </div>
    </div>
  );
}