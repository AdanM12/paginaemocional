
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const SoledadExistencial = () => {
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
            💙 <b>Recuerda:</b> la soledad existencial puede explorarse reflexionando sobre la vida y el propósito.
          </p>
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌌 Soledad Existencial</h1>
          <p className="intro">
            Sensación de vacío profundo o búsqueda de sentido en la vida, aunque tengas compañía.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>Reflexión profunda sobre el propósito y significado de la vida que puede generar sensación de soledad.</p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Sentimiento de vacío interior.</li>
            <li>Preguntas sobre el propósito y sentido de la vida.</li>
            <li>Desconexión a pesar de la compañía.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Reflexiona sobre tus valores y objetivos.</li>
            <li>Busca apoyo en personas de confianza o profesionales.</li>
            <li>Realiza actividades que te conecten con tu propósito.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 La soledad existencial invita a reflexionar y crecer, no a aislarse.
        </footer>
      </div>
    </div>
  );
};

export default SoledadExistencial;
