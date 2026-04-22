import { useState } from "react";

export default function Contacto() {
  const [formData, setFormData] = useState({ nombre: "", email: "", mensaje: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("http://localhost:5000/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) { setStatus("success"); setFormData({ nombre: "", email: "", mensaje: "" }); }
      else { setStatus("error"); }
    } catch (err) { console.error("Error:", err); setStatus("error"); }
  };

  return (
    <div className="py-4">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold mb-3">Contacto</h1>
            <p className="section-subtitle">¿Tenés dudas o querés reportar algo? Escribinos.</p>
          </div>
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              {status === "success" && <div className="alert alert-success text-center mb-4">✅ ¡Mensaje enviado correctamente! Te responderemos pronto.</div>}
              {status === "error" && <div className="alert alert-danger text-center mb-4">❌ Hubo un error al enviar. Intentá de nuevo o escribinos por otro medio.</div>}
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label fw-semibold">Nombre completo</label>
                  <input type="text" className="form-control" id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required placeholder="Ej: María González" />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">Correo electrónico</label>
                  <input type="email" className="form-control" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="tu@email.com" />
                </div>
                <div className="mb-4">
                  <label htmlFor="mensaje" className="form-label fw-semibold">Mensaje</label>
                  <textarea className="form-control" id="mensaje" name="mensaje" value={formData.mensaje} onChange={handleChange} rows="5" required placeholder="Contanos tu consulta o situación..."></textarea>
                </div>
                <button type="submit" className="btn btn-sr-primary w-100" disabled={status === "loading"}>{status === "loading" ? "Enviando..." : "Enviar mensaje"}</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}