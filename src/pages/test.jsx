import { useState } from "react";
import { Link } from "react-router-dom";

const questions = [
  {
    q: "Un desconocido te pide fotos íntimas por chat. ¿Qué hacés?",
    options: [
      "Se las envío si confío en él",
      "Lo bloqueo inmediatamente y se lo cuento a un adulto",
      "Le digo que no pero sigo hablando"
    ],
    correct: 1,
    tip: "Nunca compartas imágenes íntimas. Bloqueá, guardá pruebas y avisá a un adulto de confianza.",
    explicacion: "El grooming comienza con pedidos 'inocentes' que escalan. La confianza online es engañosa."
  },
  {
    q: "Recibís un mensaje que dice ser de Netflix pidiendo tu contraseña. ¿Qué hacés?",
    options: [
      "Ingreso mis datos rápido para no perder la cuenta",
      "Ignoro el mensaje",
      "Verifico la URL y reporto como phishing"
    ],
    correct: 2,
    tip: "Las plataformas NUNCA piden contraseñas por mensaje. Siempre verificá el dominio oficial.",
    explicacion: "El phishing usa urgencia y miedo para que actúes sin pensar. Verificá siempre la fuente."
  },
  {
    q: "Un compañero te insulta repetidamente en un grupo de WhatsApp. ¿Es ciberbullying?",
    options: [
      "Sí, si es repetido y busca dañar",
      "No, son solo bromas",
      "Solo si me duele físicamente"
    ],
    correct: 0,
    tip: "El ciberbullying es acoso repetido que causa daño emocional. Guardá capturas y pedí ayuda.",
    explicacion: "No es 'solo una broma' si te lastima. El ciberbullying deja huellas digitales como prueba."
  },
  {
    q: "¿Está bien compartir tu ubicación en tiempo real en redes sociales?",
    options: [
      "Sí, para que mis amigos me encuentren",
      "No, expone tu rutina y seguridad",
      "Solo si tengo pocos seguidores"
    ],
    correct: 1,
    tip: "Compartir ubicación en vivo permite que desconocidos sepan dónde estás. Activá la privacidad.",
    explicacion: "Publicá tus fotos DESPUÉS de salir del lugar, no durante. Así no revelás tu ubicación en tiempo real."
  },
  {
    q: "Alguien te amenaza con difundir fotos íntimas si no le pagás. ¿Es delito?",
    options: [
      "No, es un problema personal",
      "Sí, es sextorsión y es un delito",
      "Solo si las fotos son reales"
    ],
    correct: 1,
    tip: "La sextorsión es un delito. NO borres las pruebas, guardá capturas y denunciá inmediatamente.",
    explicacion: "En Argentina, la sextorsión está penada por ley (Ley 26.904). No estás solo/a, hay ayuda."
  },
  {
    q: "¿Cómo debe ser una contraseña segura?",
    options: [
      "Tu fecha de nacimiento o nombre de mascota",
      "123456 o 'password' para acordarte",
      "12+ caracteres con letras, números y símbolos"
    ],
    correct: 2,
    tip: "Usá contraseñas únicas para cada cuenta y activá la verificación en dos pasos.",
    explicacion: "Las contraseñas fáciles se hackean en segundos. Usá frases largas o un gestor de contraseñas."
  },
  {
    q: "Un docente te pide que dejes el celular en clase. ¿Por qué?",
    options: [
      "Para prohibir la tecnología",
      "Para evitar distracciones y usos inapropiados",
      "Porque no le gustan las redes"
    ],
    correct: 1,
    tip: "No se busca prohibir, sino fomentar el uso responsable y evitar interferencias en el aprendizaje.",
    explicacion: "El celular puede ser herramienta educativa, pero requiere reglas claras de uso."
  },
  {
    q: "Viste un video de un 'reto peligroso' en TikTok. ¿Qué hacés?",
    options: [
      "Lo intento para tener likes",
      "Lo comparto para que otros lo vean",
      "Lo reporto y no lo comparto"
    ],
    correct: 2,
    tip: "Los retos peligrosos pueden causar daño real. Reportalos y hablalo con un adulto.",
    explicacion: "Los algoritmos promueven contenido extremo. No alimentes el ciclo compartiendo."
  },
  {
    q: "¿Qué información NO deberías compartir en redes?",
    options: [
      "Tu comida favorita",
      "Dirección, escuela, teléfono o rutinas",
      "Tu banda de música preferida"
    ],
    correct: 1,
    tip: "Los datos personales pueden usarse para suplantación, acoso o localizarte físicamente.",
    explicacion: "Pensá: ¿le darías esta información a un desconocido en la calle? Si no, tampoco online."
  },
  {
    q: "Un amigo te cuenta que lo están ciberbullying. ¿Qué le decís?",
    options: [
      "No le des bola, es un chamuyero",
      "Guardá pruebas, bloqueá y contale a un adulto",
      "Respondéle al que lo molesta"
    ],
    correct: 1,
    tip: "Si ves ciberbullying, no seas espectador. Apoyá a la víctima y reportá el contenido.",
    explicacion: "El silencio cómplice permite que el acoso continúe. Tu apoyo puede marcar la diferencia."
  }
];

export default function Test() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("safered_test_history");
    return saved ? JSON.parse(saved) : null;
  });
  const [answers, setAnswers] = useState([]);

  const handleAnswer = (index) => {
    if (selected !== null) return;
    setSelected(index);
    setShowExplanation(true);
    
    if (index === questions[current].correct) {
      setScore(s => s + 1);
    }
    
    setAnswers([...answers, {
      question: questions[current].q,
      selected: questions[current].options[index],
      correct: questions[current].options[questions[current].correct],
      isCorrect: index === questions[current].correct
    }]);

    setTimeout(() => {
      if (current < questions.length - 1) {
        setCurrent(c => c + 1);
        setSelected(null);
        setShowExplanation(false);
      } else {
        setFinished(true);
        // Guardar en localStorage
        const currentHistory = { 
          score: index === questions[current].correct ? score + 1 : score, 
          total: questions.length, 
          date: new Date().toLocaleDateString(),
          answers: [...answers, {
            question: questions[current].q,
            selected: questions[current].options[index],
            correct: questions[current].options[questions[current].correct],
            isCorrect: index === questions[current].correct
          }]
        };
        localStorage.setItem("safered_test_history", JSON.stringify(currentHistory));
        setHistory(currentHistory);
      }
    }, 3000);
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setFinished(false);
    setSelected(null);
    setShowExplanation(false);
    setAnswers([]);
  };

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    let title, msg, recs;

    if (percent >= 80) {
      title = "🏆 ¡Excelente nivel!";
      msg = "Tenés muy buenos hábitos digitales. Seguí así y compartí lo aprendido.";
      recs = [
        "Compartí lo aprendido con amigos o familia.",
        "Ayudá a otros a identificar riesgos en redes.",
        "Mantenete actualizado en nuestra sección de recursos.",
        "Recordá: la seguridad digital es un aprendizaje continuo."
      ];
    } else if (percent >= 50) {
      title = "👍 ¡Vas por buen camino!";
      msg = "Hay algunos conceptos que podés reforzar. No te preocupes, es normal.";
      recs = [
        "Revisá la sección de Riesgos y Consejos.",
        "Mirá los videos educativos sobre los temas que fallaste.",
        "Configurá la privacidad de tus redes sociales hoy mismo.",
        "Hablá con un adulto si tenés dudas sobre algo que viste online."
      ];
    } else {
      title = "📚 Es momento de informarte";
      msg = "Algunos riesgos digitales requieren atención inmediata. No te asustes, pero actuá.";
      recs = [
        "Leé las guías oficiales de INCIBE y UNICEF.",
        "No compartas datos personales ni fotos íntimas.",
        "Si algo te incomoda, bloqueá, guardá pruebas y hablalo con un adulto.",
        "Revisá la configuración de privacidad de todas tus cuentas."
      ];
    }

    return (
      <div className="py-4">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-lg">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h2 className="display-4 fw-bold mb-2">{title}</h2>
                  <div className="display-1 fw-bold text-primary mb-3">{percent}%</div>
                  <p className="lead text-muted mb-4">{msg}</p>
                </div>

                {history && (
                  <div className="alert alert-info mb-4">
                    <strong>📊 Tu progreso:</strong> La última vez ({history.date}) obtuviste <strong>{Math.round((history.score / history.total) * 100)}%</strong>.
                    {percent > Math.round((history.score / history.total) * 100) ? " ¡Mejoraste! 🎉" : percent < Math.round((history.score / history.total) * 100) ? " Podés mejorar." : " Mantuviste tu nivel."}
                  </div>
                )}

                <div className="card bg-light border-0 mb-4">
                  <div className="card-body">
                    <h5 className="fw-bold mb-3">💡 Tus recomendaciones personalizadas:</h5>
                    <ul className="mb-0">
                      {recs.map((r, i) => <li key={i} className="mb-2">{r}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="fw-bold mb-3">📝 Revisá tus respuestas:</h5>
                  <div className="accordion" id="accordionAnswers">
                    {answers.map((a, i) => (
                      <div className="accordion-item" key={i}>
                        <h2 className="accordion-header">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${i}`}>
                            Pregunta {i + 1}: {a.isCorrect ? "✅ Correcta" : "❌ Incorrecta"}
                          </button>
                        </h2>
                        <div id={`collapse${i}`} className="accordion-collapse collapse" data-bs-parent="#accordionAnswers">
                          <div className="accordion-body">
                            <p><strong>Pregunta:</strong> {a.question}</p>
                            <p><strong>Tu respuesta:</strong> {a.selected} {a.isCorrect ? "✅" : "❌"}</p>
                            {!a.isCorrect && <p><strong>Respuesta correcta:</strong> {a.correct} ✅</p>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="d-flex flex-wrap justify-content-center gap-3">
                  <Link to="/info" className="btn btn-sr-primary btn-lg">📖 Repasar riesgos</Link>
                  <Link to="/recursos" className="btn btn-outline-secondary btn-lg">🎥 Ver videos</Link>
                  <button onClick={restart} className="btn btn-light border btn-lg">🔄 Intentar de nuevo</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[current];
  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-4">
            <h1 className="display-4 fw-bold mb-3">Test de Seguridad Digital</h1>
            <p className="lead text-muted">Pregunta {current + 1} de {questions.length}</p>
            <div className="progress mb-3" style={{ height: "10px" }}>
              <div className="progress-bar bg-primary" style={{ width: `${progress}%` }}></div>
            </div>
          </div>

          <div className="card border-0 shadow-lg mb-4">
            <div className="card-body p-5">
              <h3 className="h4 fw-semibold mb-4">{q.q}</h3>
              <div className="d-grid gap-3">
                {q.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={selected !== null}
                    className={`btn text-start p-4 fs-5 ${
                      selected === i 
                        ? i === q.correct ? "btn-success" : "btn-danger"
                        : selected !== null ? "btn-light text-muted" : "btn-outline-primary"
                    }`}
                  >
                    <span className="me-3 fw-bold">{String.fromCharCode(65 + i)}.</span> {opt}
                  </button>
                ))}
              </div>

              {showExplanation && (
                <div className={`mt-4 p-4 rounded-3 ${selected === q.correct ? "alert-success" : "alert-danger"}`}>
                  <h5 className="fw-bold mb-2">
                    {selected === q.correct ? "✅ ¡Correcto!" : "❌ No exactamente."}
                  </h5>
                  <p className="mb-2"><strong>{q.tip}</strong></p>
                  <p className="mb-0 small">{q.explicacion}</p>
                </div>
              )}

              <div className="text-center mt-4 text-muted">
                {selected !== null ? "Avanzando automáticamente..." : "Seleccioná una respuesta"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}