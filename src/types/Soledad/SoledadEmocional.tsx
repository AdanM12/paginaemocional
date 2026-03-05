
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const SoledadEmocional = () => {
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
            💙 <b>Recuerda:</b> la soledad emocional se puede manejar conectando con tus emociones y buscando apoyo.
          </p>
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>💛 Soledad Emocional</h1>
          <p className="intro">
            Sentimiento de vacío o desconexión afectiva, aunque estés rodeado de personas.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>Falta de conexión emocional con otros, sensación de incomprensión o vacío afectivo.</p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Tristeza o ansiedad interna.</li>
            <li>Sentimiento de incomprensión.</li>
            <li>Deseo de compañía emocional que no se satisface.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Habla sobre tus emociones con alguien de confianza.</li>
            <li>Busca actividades que te conecten contigo mismo y con otros.</li>
            <li>Considera apoyo profesional si el sentimiento persiste.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Reconocer tus emociones es el primer paso para superar la soledad emocional.
        </footer>
      </div>
    </div>
  );
};

export default SoledadEmocional;
