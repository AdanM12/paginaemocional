import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const DepresionSituacional = () => {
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
          <p>💙 <b>Recuerda:</b> la depresión situacional suele ser temporal, pero requiere apoyo.</p>
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌱 Depresión Situacional</h1>
          <p className="intro">Tristeza o bajo estado de ánimo causada por eventos específicos, como pérdida o cambios importantes.</p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>Reacción emocional a eventos estresantes o traumáticos, que puede durar semanas o meses.</p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Tristeza, ansiedad o culpa por la situación vivida.</li>
            <li>Pérdida de interés temporal en actividades.</li>
            <li>Cambios en sueño, apetito o energía.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Habla sobre tus sentimientos con personas de confianza.</li>
            <li>Mantén rutinas y autocuidado.</li>
            <li>Busca ayuda profesional si los síntomas persisten.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Los momentos difíciles pasan, y pedir apoyo ayuda a superarlos.
        </footer>
      </div>
    </div>
  );
};

export default DepresionSituacional;
