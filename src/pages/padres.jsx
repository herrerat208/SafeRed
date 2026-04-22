import { useState } from "react";

export default function Padres() {
  const [activeTab, setActiveTab] = useState("padres");

  return (
    <div className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">Espacio para Adultos Responsables</h1>
        <p className="lead text-muted">
          Información clara, realista y sin ambigüedades para acompañar y educar.
        </p>
      </div>

      {/* TABS */}
      <ul className="nav nav-tabs-custom justify-content-center mb-5" role="tablist">
        <li className="nav-item" role="presentation">
          <button className={`nav-link ${activeTab === "padres" ? "active" : ""}`} onClick={() => setActiveTab("padres")} role="tab">
            <i className="bi bi-people me-2"></i>Para Padres y Tutores
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button className={`nav-link ${activeTab === "docentes" ? "active" : ""}`} onClick={() => setActiveTab("docentes")} role="tab">
            <i className="bi bi-mortarboard me-2"></i>Para Docentes
          </button>
        </li>
      </ul>

      {/* CONTENIDO PADRES */}
      {activeTab === "padres" && (
        <div className="row justify-content-center animate-fade-in-up">
          <div className="col-lg-9">
            <div className="card border-0 shadow-sm mb-4 vertical-accent">
              <div className="card-body p-5">
                <h2 className="h3 fw-bold mb-4"><i className="bi bi-house-door me-2 text-primary"></i>Tu responsabilidad como padre o tutor</h2>
                
                <div className="alert alert-info mb-4 border-0 bg-light">
                  <strong><i className="bi bi-info-circle me-1"></i> Importante:</strong> Los menores pueden hablar con cualquier persona, subir o ver material dañino. Tu rol es revisar, acompañar y concientizar, no controlar por miedo.
                </div>

                <div className="mb-4">
                  <h3 className="h5 fw-semibold mb-3 text-primary">Riesgos que deben conocer</h3>
                  
                  <div className="mb-3">
                    <h4 className="h6 fw-bold mb-2"><i className="bi bi-chat-square-exclamation me-1"></i> Ciberbullying</h4>
                    <p className="text-secondary">El acoso repetido a través de pantallas afecta la autoestima y el rendimiento escolar. No son "solo bromas".</p>
                    <p className="text-secondary small"><strong>Acción:</strong> Guardá pruebas, bloqueá al agresor y hablá con la escuela.</p>
                  </div>
                  <hr className="my-3"/>
                  <div className="mb-3">
                    <h4 className="h6 fw-bold mb-2"><i className="bi bi-person-badge me-1"></i> Grooming</h4>
                    <p className="text-secondary">Adultos que se hacen pasar por jóvenes para ganar confianza con fines manipulativos o sexuales.</p>
                    <p className="text-secondary small"><strong>Señales:</strong> Recibe regalos de desconocidos, pasa mucho tiempo chateando, se pone nervioso cuando le preguntás.</p>
                  </div>
                  <hr className="my-3"/>
                  <div className="mb-3">
                    <h4 className="h6 fw-bold mb-2"><i className="bi bi-geo-alt me-1"></i> Exposición en redes</h4>
                    <p className="text-secondary">Compartir ubicación, rutinas o datos personales genera riesgos reales de seguridad física y digital.</p>
                    <p className="text-secondary small"><strong>Consejo:</strong> Revisá junto a tu hijo la configuración de privacidad de sus redes.</p>
                  </div>
                </div>

                <div className="alert alert-warning mb-0 border-0">
                  <strong><i className="bi bi-lightbulb me-1"></i> Recordatorio:</strong> La comunicación abierta es la mejor prevención. No esperes a que ocurra un problema para hablar de seguridad digital.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONTENIDO DOCENTES */}
      {activeTab === "docentes" && (
        <div className="row justify-content-center animate-fade-in-up">
          <div className="col-lg-9">
            <div className="card border-0 shadow-sm mb-4 vertical-accent">
              <div className="card-body p-5">
                <h2 className="h3 fw-bold mb-4"><i className="bi bi-mortarboard me-2 text-success"></i>Tu rol en el aula</h2>
                
                <div className="alert alert-success mb-4 border-0 bg-light">
                  <strong><i className="bi bi-check-circle me-1"></i> Enfoque pedagógico:</strong> No se busca prohibir el uso de celulares o redes, sino concientizar sobre sus peligros y enseñar a usarlos con responsabilidad. La educación digital es parte de la formación integral.
                </div>

                <div className="mb-4">
                  <h3 className="h5 fw-semibold mb-3 text-success">Acciones clave en clase</h3>
                  
                  <div className="mb-3">
                    <h4 className="h6 fw-bold mb-2"><i className="bi bi-phone me-1"></i> Control del uso de dispositivos</h4>
                    <p className="text-secondary">Establecé reglas claras sobre cuándo y cómo se pueden usar los dispositivos. Explicá el porqué de las normas.</p>
                  </div>
                  <hr className="my-3"/>
                  <div className="mb-3">
                    <h4 className="h6 fw-bold mb-2"><i className="bi bi-eye me-1"></i> Detección de ciberbullying</h4>
                    <p className="text-secondary">Notá señales: aislamiento, cambios de humor, bajo rendimiento. No minimices los conflictos como "cosas de chicos".</p>
                    <p className="text-secondary small"><strong>Acción:</strong> Documentá incidentes, involucrá a la dirección y familias.</p>
                  </div>
                  <hr className="my-3"/>
                  <div className="mb-3">
                    <h4 className="h6 fw-bold mb-2"><i className="bi bi-heart me-1"></i> Fomento del respeto digital</h4>
                    <p className="text-secondary">Incorporá la ciudadanía digital en tus clases. Discutí casos reales y promové la empatía: "¿Cómo te sentirías si te pasara esto a vos?".</p>
                  </div>
                </div>

                <div className="alert alert-info mb-0 border-0">
                  <strong><i className="bi bi-lightbulb me-1"></i> Clave:</strong> La tecnología no es el enemigo. Formá ciudadanos digitales responsables, no solo usuarios de tecnología.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}