// src/types/Ansiedad/AnsiedadAcademica.tsx
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AnsiedadAcademica = () => {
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
            💙 <b>Recuerda:</b> la ansiedad académica se puede manejar con organización y técnicas de estudio.
          </p>
        </div>
      </div>

     
      <div className="topic-container">
        <div className="topic-header">
          <h1>📚 Ansiedad Académica</h1>
          <p className="intro">
            Estrés o nerviosismo relacionado con exámenes, tareas o desempeño escolar.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>
            Se manifiesta como preocupación excesiva por notas, presentaciones o expectativas académicas.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Dificultad para concentrarse en clases o tareas.</li>
            <li>Insomnio o problemas de sueño antes de evaluaciones.</li>
            <li>Mareos, palpitaciones o malestar físico durante exámenes.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Organiza tu tiempo y planifica el estudio.</li>
            <li>Practica respiración y relajación antes de exámenes.</li>
            <li>Habla con profesores o profesionales si la ansiedad es intensa.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Con organización y apoyo, la ansiedad académica se puede manejar.
        </footer>
      </div>
    </div>
  );
};

export default AnsiedadAcademica;
