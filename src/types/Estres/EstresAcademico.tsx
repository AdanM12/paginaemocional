
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const EstresAcademico = () => {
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
          💙 <b>Recuerda:</b> tu salud mental es importante, incluso en la escuela.
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>📚 Estrés Académico</h1>
          <p className="intro">
            El estrés académico aparece cuando las exigencias escolares o universitarias
            superan tus recursos. Puede afectar concentración, rendimiento y bienestar.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Causas comunes</h2>
          <ul>
            <li>Exámenes y evaluaciones frecuentes.</li>
            <li>Altas expectativas personales o familiares.</li>
            <li>Falta de organización o planificación del estudio.</li>
            <li>Presión por notas o logros académicos.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Cómo manejarlo</h2>
          <ul>
            <li>Organiza tus tiempos y planifica tus tareas.</li>
            <li>Descansa y duerme lo suficiente.</li>
            <li>Usa técnicas de relajación como respiración o meditación.</li>
            <li>Habla con profesores, tutores o compañeros si te sientes sobrecargado(a).</li>
            <li>Busca apoyo psicológico si el estrés es intenso.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Manejar el estrés académico te ayuda a aprender mejor y cuidar tu bienestar.
        </footer>
      </div>
    </div>
  );
};

export default EstresAcademico;
