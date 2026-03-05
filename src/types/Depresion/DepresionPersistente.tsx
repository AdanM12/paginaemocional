import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const DepresionPersistente = () => {
  const tiposDepresion = [
    { nombre: "Depresión Mayor", ruta: "/types/depresion/mayor" },
    { nombre: "Depresión Persistente", ruta: "/types/depresion/persistente" },
    { nombre: "Depresión Postparto", ruta: "/types/depresion/postparto" },
    { nombre: "Depresión Situacional", ruta: "/types/depresion/situacional" }
  ];

  return (
    <div className="topic-layout">
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Depresión</h3>
        <ul className="sidebar-list">
          {tiposDepresion.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>
        <div className="sidebar-support-box">
          <p>💙 <b>Recuerda:</b> la depresión persistente requiere seguimiento continuo.</p>
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌱 Depresión Persistente (Distimia)</h1>
          <p className="intro">Estado de ánimo bajo la mayor parte del tiempo durante años, aunque menos intenso que la depresión mayor.</p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>Tristeza crónica, baja autoestima, dificultades para tomar decisiones y mantener relaciones.</p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Desánimo persistente y falta de motivación.</li>
            <li>Problemas de sueño o apetito.</li>
            <li>Sentimientos de desesperanza.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Apoyo psicológico regular y posible medicación según profesional.</li>
            <li>Mantener rutinas diarias y actividad física.</li>
            <li>Hablar con amigos o familiares de confianza.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Con tratamiento y apoyo, la distimia puede mejorar.
        </footer>
      </div>
    </div>
  );
};

export default DepresionPersistente;
