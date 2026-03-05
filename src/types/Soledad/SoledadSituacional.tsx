
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const SoledadSituacional = () => {
  const tiposSoledad = [
    { nombre: "Emocional", ruta: "emocional" },
    { nombre: "Social", ruta: "social" },
    { nombre: "Situacional", ruta: "situacional" },
    { nombre: "Existencial", ruta: "existencial" }
  ];

  return (
    <div className="topic-layout">
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Soledad</h3>
        <ul className="sidebar-list">
          {tiposSoledad.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={`/types/soledad/${tipo.ruta}`}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>
        <div className="sidebar-support-box">
          <p>
            💙 <b>Recuerda:</b> la soledad situacional es temporal y puede mejorar al cambiar de entorno o situación.
          </p>
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>⏳ Soledad Situacional</h1>
          <p className="intro">
            Soledad causada por circunstancias específicas, como mudanzas, cambios de trabajo o pérdidas temporales.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>Es temporal y depende de la situación externa que te aísla de otros.</p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Sentimiento de aislamiento temporal.</li>
            <li>Tristeza o frustración por cambios recientes.</li>
            <li>Deseo de retomar contacto con otros.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Busca nuevas oportunidades para socializar.</li>
            <li>Mantente en contacto con amigos o familiares.</li>
            <li>Adapta tu rutina a la nueva situación para sentirte más conectado.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda, la soledad situacional es temporal y se puede superar con acción y conexión.
        </footer>
      </div>
    </div>
  );
};

export default SoledadSituacional;
