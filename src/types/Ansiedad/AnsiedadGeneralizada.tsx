
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AnsiedadGeneralizada = () => {

  const tiposAnsiedad = [
    { nombre: "Ansiedad Generalizada", ruta: "/types/ansiedad/generalizada" },
    { nombre: "Ansiedad Social", ruta: "/types/ansiedad/social" },
    { nombre: "Ansiedad Académica", ruta: "/types/ansiedad/academica" },
    { nombre: "Ansiedad Emocional", ruta: "/types/ansiedad/emocional" },
  ];

  return (
    <div className="topic-layout">
    
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Ansiedad</h3>
        <ul className="sidebar-list">
          {tiposAnsiedad.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>

        <div className="sidebar-support-box">
          <p>
            💙 <b>Recuerda:</b> la ansiedad es manejable. Busca ayuda cuando lo necesites.
          </p>
        </div>
      </div>

      
      <div className="topic-container">
        <div className="topic-header">
          <h1>🌱 Ansiedad Generalizada</h1>
          <p className="intro">
            Preocupación excesiva por múltiples aspectos de la vida cotidiana.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>
            La ansiedad generalizada se manifiesta como preocupación constante 
            sobre trabajo, estudios, salud o relaciones, incluso sin una causa clara.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Inquietud o sensación de estar al límite.</li>
            <li>Dificultad para concentrarse o relajarse.</li>
            <li>Tensión muscular, fatiga y problemas de sueño.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Practica respiración profunda y técnicas de relajación.</li>
            <li>Establece rutinas y organiza tus tareas.</li>
            <li>Habla con alguien de confianza o un profesional de la salud mental.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Tu bienestar es importante. No estás solo(a).
        </footer>
      </div>
    </div>
  );
};

export default AnsiedadGeneralizada;
