import { useState } from "react";

const knowledgeBase = [
  { 
    keys: ["grooming", "adulto", "desconocido", "mayor"], 
    ans: "🚨 El grooming es cuando un adulto gana la confianza de un menor para manipularlo sexualmente o pedirle contenido íntimo.",
    action: "Si te pasa: 1) NO respondas, 2) Bloqueá inmediatamente, 3) Guardá capturas, 4) Contale a un adulto de confianza, 5) Denunciá al 137 (Argentina) o 017 (España)."
  },
  { 
    keys: ["bullying", "insulto", "burla", "ciberbullying", "acoso", "molestar"], 
    ans: "🛑 El ciberbullying es acoso repetido a través de pantallas que causa daño emocional.",
    action: "Qué hacer: 1) No respondas ni devuelvas el ataque, 2) Guardá capturas como prueba, 3) Bloqueá al agresor, 4) Reportá en la plataforma, 5) Hablá con tus padres o un docente."
  },
  { 
    keys: ["contraseña", "clave", "password", "segura"], 
    ans: "🔒 Una contraseña segura debe tener al menos 12 caracteres mezclando mayúsculas, minúsculas, números y símbolos.",
    action: "Consejos: 1) No uses la misma para todo, 2) No uses datos personales (fecha de nacimiento, nombre de mascota), 3) Activá la verificación en dos pasos, 4) Usá un gestor de contraseñas si necesitás."
  },
  { 
    keys: ["privacidad", "datos", "perfil", "información personal"], 
    ans: "👁️ Tu privacidad es fundamental. Configurá tus redes en 'Privado' para que solo amigos vean tu contenido.",
    action: "Revisá: 1) Quién puede ver tus publicaciones, 2) Quién puede enviarte mensajes, 3) Desactivá la ubicación automática, 4) No aceptes desconocidos, 5) Pensá antes de publicar."
  },
  { 
    keys: ["phishing", "estafa", "mensaje falso", "correo extraño"], 
    ans: "🎣 El phishing son mensajes falsos que imitan empresas para robar tus datos o contraseñas.",
    action: "Detectalo: 1) Verificá el remitente (ej: netflix-support.com NO es Netflix), 2) No hagas clic en enlaces sospechosos, 3) Las empresas NUNCA piden contraseñas por mensaje, 4) Ingresá directamente al sitio oficial."
  },
  { 
    keys: ["sexting", "fotos", "íntimas", "desnudos", "sextorsión"], 
    ans: "⚠️ El sexting (enviar fotos íntimas) es riesgoso. Una vez que enviás una imagen, perdés el control sobre ella.",
    action: "Si te presionan: 1) Decí NO, nadie tiene derecho a exigirte fotos, 2) Si ya las enviaste y te amenazan (sextorsión), es un DELITO, 3) NO borres las pruebas, 4) Denunciá inmediatamente."
  },
  { 
    keys: ["ayuda", "socorro", "urgencia", "peligro", "denuncia", "llamar"], 
    ans: "🆘 Si estás en peligro inmediato, llamá al 911.",
    action: "Líneas de ayuda: 🇦 Argentina: 137 (Línea de los Derechos), 🇪🇸 España: 017 (INCIBE), 🌍 Internacional: Childline. También podés hablar con un adulto de confianza, docente o orientador."
  },
  { 
    keys: ["redes", "tiempo", "adicción", "mucho", "celular"], 
    ans: "📱 El uso excesivo de pantallas puede afectar tu sueño, rendimiento escolar y relaciones.",
    action: "Equilibrá: 1) Establecé horarios sin pantallas (comidas, antes de dormir), 2) Priorizá actividades offline (deporte, hobbies), 3) Usá las herramientas de 'bienestar digital' para monitorear tu tiempo."
  },
  { 
    keys: ["suplantación", "identidad", "perfil falso", "cuenta"], 
    ans: "👤 La suplantación es cuando alguien crea un perfil falso con tus datos o fotos.",
    action: "Protegete: 1) Usá contraseñas únicas, 2) Activá la verificación en dos pasos, 3) Revisá periódicamente tu nombre en Google, 4) Reportá perfiles falsos inmediatamente."
  },
  { 
    keys: ["videojuego", "juego", "online", "fortnite", "free"], 
    ans: "🎮 Los videojuegos online pueden exponerte a desconocidos. Configurá la privacidad del juego.",
    action: "Seguridad en juegos: 1) No compartas datos personales en el chat, 2) No aceptes encuentros con jugadores que solo conocés online, 3) Usá auriculares con micrófono muteable, 4) Reportá comportamientos tóxicos."
  }
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { from: "bot", text: "¡Hola! 👋 Soy el asistente de SafeRed. Estoy acá para ayudarte con dudas sobre seguridad en internet.\n\nPodés preguntarme sobre:\n• Grooming\n• Ciberbullying\n• Contraseñas seguras\n• Privacidad en redes\n• Phishing\n• Y más...\n\n¿En qué te ayudo?" }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { from: "user", text: input };
    setMessages(prev => [...prev, userMsg]);

    const lowerInput = input.toLowerCase();
    let found = false;
    
    for (let item of knowledgeBase) {
      if (item.keys.some(k => lowerInput.includes(k))) {
        setTimeout(() => {
          setMessages(prev => [...prev, { from: "bot", text: item.ans + "\n\n" + item.action }]);
        }, 500);
        found = true;
        break;
      }
    }

    if (!found) {
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          from: "bot", 
          text: "🤔 No encontré una respuesta exacta para eso. Te sugiero:\n\n1. Revisar la sección de 'Riesgos y Consejos'\n2. Mirar los videos educativos\n3. Hablar con un adulto de confianza si es algo urgente\n\n¿Querés que te lleve a alguna de estas secciones?" 
        }]);
      }, 500);
    }

    setInput("");
  };

  const quickQuestions = [
    "¿Qué es el grooming?",
    "¿Cómo hacer una contraseña segura?",
    "¿Qué hago si me hacen ciberbullying?",
    "¿Cómo configuro mi privacidad?"
  ];

  return (
    <>
      {isOpen && (
        <div className="card shadow-lg border-0 position-fixed bottom-0 end-0 mb-5 me-4" style={{ width: "350px", maxHeight: "500px", zIndex: 1050 }}>
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <div>
              <span>🤖</span> Asistente SafeRed
              <small className="d-block" style={{ fontSize: "0.75rem" }}>Te respondo al instante</small>
            </div>
            <button className="btn-close btn-close-white" onClick={() => setIsOpen(false)}></button>
          </div>
          
          <div className="card-body p-2" style={{ height: "300px", overflowY: "auto", background: "var(--bs-light)" }}>
            {messages.map((m, i) => (
              <div key={i} className={`mb-2 ${m.from === "user" ? "text-end" : "text-start"}`}>
                <span className={`d-inline-block p-2 rounded-3 ${m.from === "user" ? "bg-primary text-white" : "bg-white text-dark border"}`} style={{ maxWidth: "85%", fontSize: "0.85rem", whiteSpace: "pre-line" }}>
                  {m.text}
                </span>
              </div>
            ))}
          </div>

          <div className="card-footer bg-white p-2">
            <div className="d-flex gap-2 mb-2 flex-wrap">
              {quickQuestions.map((q, i) => (
                <button 
                  key={i} 
                  className="btn btn-sm btn-outline-primary" 
                  onClick={() => setInput(q)}
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="d-flex gap-2">
              <input 
                className="form-control form-control-sm" 
                placeholder="Escribí tu duda..." 
                value={input} 
                onChange={e => setInput(e.target.value)} 
                onKeyDown={e => e.key === "Enter" && handleSend()} 
              />
              <button className="btn btn-sm btn-primary" onClick={handleSend}>➤</button>
            </div>
          </div>
        </div>
      )}
      
      <button 
        className="btn btn-primary rounded-circle position-fixed bottom-0 end-0 mb-3 me-4 shadow-lg d-flex align-items-center justify-content-center" 
        style={{ width: "60px", height: "60px", zIndex: 1040, fontSize: "24px" }} 
        onClick={() => setIsOpen(!isOpen)} 
        aria-label="Abrir chat"
      >
        {isOpen ? "✕" : "💬"}
      </button>
    </>
  );
}