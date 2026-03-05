
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const EstresLaboral = () => {
  const tiposEstres = [
    { nombre: "Estrés Laboral", ruta: "/types/estres/laboral" },
    { nombre: "Estrés Académico", ruta: "/types/estres/academico" },
    { nombre: "Estrés Emocional", ruta: "/types/estres/emocional" },
    { nombre: "Estrés Familiar", ruta: "/types/estres/familiar" }
  ];

  return (
    <div className="topic-layout">
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Estrés</h3>
        <ul className="sidebar-list">
          {tiposEstres.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>
        <div className="sidebar-support-box">
          💙 <b>Recuerda:</b> tu salud mental es importante, incluso en el trabajo.
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>💼 Estrés Laboral</h1>
          <p className="intro">
            El estrés laboral surge cuando las exigencias del trabajo superan tus recursos
            o capacidades. Puede afectar tu rendimiento y tu bienestar.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Causas comunes</h2>
          <ul>
            <li>Exceso de trabajo o plazos ajustados.</li>
            <li>Falta de control sobre tus tareas.</li>
            <li>Conflictos con compañeros o jefes.</li>
            <li>Inseguridad laboral o temor a perder el empleo.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Cómo manejarlo</h2>
          <ul>
            <li>Organiza y prioriza tus tareas.</li>
            <li>Establece límites claros y descansa adecuadamente.</li>
            <li>Habla con tu superior si algo te sobrecarga.</li>
            <li>Practica técnicas de relajación y ejercicio.</li>
            <li>Busca apoyo profesional si el estrés es intenso.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Tu bienestar laboral es prioridad. No ignores las señales de estrés.
        </footer>
      </div>
    </div>
  );
};

export default EstresLaboral;
