
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const SoledadSocial = () => {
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
            💙 <b>Recuerda:</b> la soledad social se puede aliviar conectando con personas y actividades de tu entorno.
          </p>
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🤝 Soledad Social</h1>
          <p className="intro">
            Sentimiento de aislamiento social o desconexión con tu comunidad y círculos sociales.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>Falta de interacción social significativa, sensación de no pertenecer o de ser ignorado.</p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Evitar reuniones o encuentros sociales.</li>
            <li>Sentirse excluido o desconectado de los demás.</li>
            <li>Ansiedad o incomodidad en contextos sociales.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Participa en grupos o actividades comunitarias.</li>
            <li>Conecta con amigos y familiares regularmente.</li>
            <li>Busca apoyo profesional si la sensación de aislamiento persiste.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 La conexión social fortalece tu bienestar. No estás solo(a).
        </footer>
      </div>
    </div>
  );
};

export default SoledadSocial;
