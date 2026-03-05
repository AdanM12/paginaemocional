import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const DepresionPostparto = () => {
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
          <p>💙 <b>Recuerda:</b> la depresión postparto es común y tratable con apoyo adecuado.</p>
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌱 Depresión Postparto</h1>
          <p className="intro">Estado de ánimo bajo tras el nacimiento de un hijo, que puede afectar el vínculo madre-bebé.</p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>Tristeza, fatiga extrema, ansiedad o irritabilidad después del parto.</p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Llorar con facilidad y sentimientos de culpa.</li>
            <li>Ansiedad o preocupación excesiva por el bebé.</li>
            <li>Alteraciones de sueño y apetito.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Busca ayuda profesional de inmediato.</li>
            <li>Comparte tus sentimientos con familiares o grupos de apoyo.</li>
            <li>Mantén descansos, alimentación y apoyo emocional constante.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 No estás sola. Con ayuda, la depresión postparto mejora.
        </footer>
      </div>
    </div>
  );
};

export default DepresionPostparto;
