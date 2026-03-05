
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AutoestimaMedia = () => {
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
          💙 <b>Recuerda:</b> la autoestima media puede mejorar con autoconocimiento y práctica diaria.
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌿 Autoestima Media</h1>
          <p className="intro">
            Balance entre confianza y dudas. Reconoces tus capacidades pero dudas de ti mismo en ciertas situaciones.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <ul>
            <li>Valoración positiva de uno mismo, pero con inseguridades ocasionales.</li>
            <li>Puede depender de la opinión de otros.</li>
            <li>Confianza moderada en la toma de decisiones.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Cómo mejorarla</h2>
          <ul>
            <li>Practica la autoaceptación y reconocimiento de logros.</li>
            <li>Establece metas alcanzables y celebra los avances.</li>
            <li>Rodéate de personas que refuercen tu seguridad y confianza.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌼 Reconoce tu valor, incluso si a veces dudas de ti mismo.
        </footer>
      </div>
    </div>
  );
};

export default AutoestimaMedia;
