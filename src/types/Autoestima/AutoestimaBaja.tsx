
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AutoestimaBaja = () => {
  const tiposAutoestima = [
    { nombre: "Autoestima Alta", ruta: "/types/autoestima/alta" },
    { nombre: "Autoestima Media", ruta: "/types/autoestima/media" },
    { nombre: "Autoestima Baja", ruta: "/types/autoestima/baja" },
    { nombre: "Autoestima Situacional", ruta: "/types/autoestima/situacional" }
  ];

  return (
    <div className="topic-layout">
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Autoestima</h3>
        <ul className="sidebar-list">
          {tiposAutoestima.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>
        <div className="sidebar-support-box">
          💙 <b>Recuerda:</b> la autoestima baja puede mejorar con autoconocimiento y apoyo profesional.
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌱 Autoestima Baja</h1>
          <p className="intro">
            Falta de confianza y valoración personal. Puede generar inseguridad y miedo al fracaso.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <ul>
            <li>Autocrítica constante y dudas sobre tus capacidades.</li>
            <li>Miedo al rechazo o a cometer errores.</li>
            <li>Dependencia de la opinión externa para sentirse valorado.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Cómo mejorarla</h2>
          <ul>
            <li>Practica la autoaceptación y reconoce tus logros.</li>
            <li>Evita compararte con otros y enfócate en tu progreso personal.</li>
            <li>Busca apoyo profesional si la inseguridad afecta tu vida diaria.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌼 Trabaja en tu autovaloración cada día. Eres digno(a) de respeto y amor propio.
        </footer>
      </div>
    </div>
  );
};

export default AutoestimaBaja;
