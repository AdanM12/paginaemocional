
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AutoestimaAlta = () => {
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
          💙 <b>Recuerda:</b> mantener tu autoestima alta requiere práctica diaria y autoconocimiento.
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌟 Autoestima Alta</h1>
          <p className="intro">
            Confianza en uno mismo, valoración positiva y capacidad de afrontar retos con seguridad.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <ul>
            <li>Se reconoce y valora a sí mismo sin compararse con otros.</li>
            <li>Muestra seguridad en la toma de decisiones.</li>
            <li>Resiliencia ante errores o fracasos.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Cómo mantenerla</h2>
          <ul>
            <li>Practica la autoafirmación y gratitud personal.</li>
            <li>Rodéate de relaciones saludables y de apoyo.</li>
            <li>Establece metas realistas y celebra los logros.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌼 Confía en ti mismo y reconoce tu valor cada día.
        </footer>
      </div>
    </div>
  );
};

export default AutoestimaAlta;
