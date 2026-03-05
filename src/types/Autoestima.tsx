
import { Link } from "react-router-dom";
import "../css/globalTopics.css";

const Autoestima = () => {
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
          💙 <b>Recuerda:</b> la autoestima es clave para tu bienestar emocional. Reconócete y cuídate.
        </div>
      </div>

     
      <div className="topic-container">
        <div className="topic-header">
          <h1>🌟 Autoestima: Comprender y Fortalecer</h1>
          <p className="intro">
            La autoestima es fundamental para tu bienestar emocional. Aprende a reconocer tu valor y fortalecer tu amor propio 💙
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 ¿Qué es la autoestima?</h2>
          <p>
            Es la valoración que tienes de ti mismo(a), incluyendo tu capacidad para aceptar tus fortalezas y debilidades.
            Una autoestima sana te ayuda a enfrentar retos con confianza y resiliencia.
          </p>
        </section>

        <section className="topic-section">
          <h2>✨ Señales de buena autoestima</h2>
          <ul>
            <li>Te reconoces como valioso(a) y digno(a) de respeto.</li>
            <li>Confías en tus capacidades y decisiones.</li>
            <li>Te respetas emocionalmente y aceptas tus errores.</li>
            <li>Muestras seguridad y asertividad en relaciones y retos personales.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🌱 Cómo fortalecerla</h2>
          <ul>
            <li>Háblate con amabilidad y reconócete a diario.</li>
            <li>Rodéate de personas que te apoyen y te inspiren.</li>
            <li>Establece metas personales y celebra tus logros.</li>
            <li>Reflexiona sobre tus fortalezas y áreas de mejora.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌼 Tu autoestima es la base de tu bienestar emocional. Cree en ti y cuídate cada día.
        </footer>
      </div>
    </div>
  );
};

export default Autoestima;
