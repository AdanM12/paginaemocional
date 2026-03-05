import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const DepresionMayor = () => {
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
          <p>💙 <b>Recuerda:</b> la depresión es tratable. Busca apoyo profesional si lo necesitas.</p>
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌱 Depresión Mayor</h1>
          <p className="intro">Trastorno caracterizado por tristeza intensa y pérdida de interés en actividades.</p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>Pérdida de interés o placer en casi todas las actividades, cambios en apetito y sueño, fatiga y sentimientos de culpa.</p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Tristeza persistente o vacío emocional.</li>
            <li>Dificultad para concentrarse o tomar decisiones.</li>
            <li>Pérdida de energía y motivación.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Busca apoyo profesional con psicólogos o psiquiatras.</li>
            <li>Habla con personas de confianza sobre cómo te sientes.</li>
            <li>Mantén rutinas de sueño, alimentación y ejercicio.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 No estás solo(a). La depresión tiene tratamiento.
        </footer>
      </div>
    </div>
  );
};

export default DepresionMayor;
