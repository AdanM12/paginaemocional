
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AnsiedadSocial = () => {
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
            💙 <b>Recuerda:</b> la ansiedad social se puede manejar con apoyo y práctica.
          </p>
        </div>
      </div>

      
      <div className="topic-container">
        <div className="topic-header">
          <h1>🌱 Ansiedad Social</h1>
          <p className="intro">
            Miedo o incomodidad intensa en situaciones sociales o de interacción.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>
            La ansiedad social implica sentir temor de ser juzgado, criticado o rechazado 
            en situaciones sociales.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Inseguridad o nerviosismo al hablar con otros.</li>
            <li>Evitar reuniones o eventos sociales.</li>
            <li>Sensación de incomodidad intensa o ruborización.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Practica interacciones sociales en entornos seguros.</li>
            <li>Respiración y relajación antes de situaciones sociales.</li>
            <li>Habla con un profesional si la ansiedad limita tu vida diaria.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 No estás solo(a). Con práctica y apoyo, se puede superar.
        </footer>
      </div>
    </div>
  );
};

export default AnsiedadSocial;
