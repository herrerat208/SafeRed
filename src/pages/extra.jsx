export default function Extra() {
  return (
    <div>
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">Sobre SafeRed</h1>
        <p className="section-subtitle">Conocé quiénes somos y cuál es nuestra misión</p>
      </div>
      <div className="row g-4 mb-5">
        <div className="col-lg-8 mx-auto">
          <div className="card border-0 shadow-sm p-4">
            <h3 className="fw-bold mb-3">🛡️ Nuestra Misión</h3>
            <p className="lead text-muted mb-4">SafeRed trabaja para hacer de internet un lugar seguro y positivo para niños y jóvenes.</p>
            <p className="mb-3">Somos una plataforma educativa que busca <strong>informar, prevenir y concientizar</strong> sobre los riesgos digitales. Nos basamos en las mejores prácticas de organizaciones internacionales como:</p>
            <ul className="list-unstyled mb-4">
              <li className="mb-2">✓ <strong>INCIBE</strong> - Instituto Nacional de Ciberseguridad de España</li>
              <li className="mb-2">✓ <strong>UNICEF</strong> - Fondo de las Naciones Unidas para la Infancia</li>
              <li className="mb-2">✓ <strong>Childnet</strong> - Organización británica de seguridad digital</li>
              <li className="mb-2">✓ <strong>NetSmartz</strong> - Programa del National Center for Missing & Exploited Children</li>
            </ul>
            <h4 className="fw-bold mb-3 mt-4">¿A quién va dirigido?</h4>
            <div className="row g-3 mb-4">
              <div className="col-md-6"><div className="p-3 bg-light rounded-3"><h6 className="fw-semibold mb-2">👥 Jóvenes (10-18 años)</h6><p className="small mb-0">Información clara y práctica para navegar con confianza.</p></div></div>
              <div className="col-md-6"><div className="p-3 bg-light rounded-3"><h6 className="fw-semibold mb-2">👨‍‍👧 Padres y tutores</h6><p className="small mb-0">Herramientas para acompañar y concientizar a sus hijos.</p></div></div>
              <div className="col-md-6"><div className="p-3 bg-light rounded-3"><h6 className="fw-semibold mb-2">👨‍🏫 Docentes</h6><p className="small mb-0">Recursos para educar sobre ciudadanía digital responsable.</p></div></div>
              <div className="col-md-6"><div className="p-3 bg-light rounded-3"><h6 className="fw-semibold mb-2">🛡️ Profesionales</h6><p className="small mb-0">Material validado para trabajar en instituciones.</p></div></div>
            </div>
            <div className="alert alert-info mb-0"><strong>💡 Nuestro enfoque:</strong> No buscamos prohibir la tecnología, sino empoderar a los usuarios con información realista y herramientas prácticas para usar internet de forma responsable y segura.</div>
          </div>
        </div>
      </div>
    </div>
  );
}