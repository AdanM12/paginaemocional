
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AnsiedadEmocional = () => {
  const tiposAnsiedad = [
    { nombre: "Ansiedad Generalizada", ruta: "/types/ansiedad/generalizada" },
    { nombre: "Ansiedad Social", ruta: "/types/ansiedad/social" },
    { nombre: "Ansiedad Académica", ruta: "/types/ansiedad/academica" },
    { nombre: "Ansiedad Emocional", ruta: "/types/ansiedad/emocional" },
  ];

  return (
    <div className="topic-layout">
     
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Ansiedad</h3>
        <ul className="sidebar-list">
          {tiposAnsiedad.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>

        <div className="sidebar-support-box">
          <p>
            💙 <b>Recuerda:</b> la ansiedad emocional se puede controlar con apoyo y estrategias de regulación emocional.
          </p>
        </div>
      </div>

      
      <div className="topic-container">
        <div className="topic-header">
          <h1>💖 Ansiedad Emocional</h1>
          <p className="intro">
            Ansiedad que surge por emociones intensas, conflictos internos o situaciones personales.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>
            Puede aparecer como nerviosismo, preocupación excesiva o miedo intenso frente a situaciones emocionales.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Inquietud, irritabilidad o cambios de humor.</li>
            <li>Llanto frecuente o sensación de desbordamiento emocional.</li>
            <li>Problemas de sueño o apetito debido a emociones intensas.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Identifica tus emociones y reflexiona sobre ellas.</li>
            <li>Practica técnicas de relajación y respiración.</li>
            <li>Busca apoyo emocional de personas de confianza o profesionales.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Tu bienestar emocional es prioridad. No estás solo(a).
        </footer>
      </div>
    </div>
  );
};

export default AnsiedadEmocional;
