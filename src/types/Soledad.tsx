
import { Link } from "react-router-dom";
import "../css/globalTopics.css";

const Soledad = () => {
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
              <Link to={`/types/soledad/${tipo.ruta}`}>
                {tipo.nombre}
              </Link>
            </li>
          ))}
        </ul>
        <div className="sidebar-support-box">
          <p>
            💙 <b>Recuerda:</b> la soledad es una experiencia normal. Con apoyo y actividades, se puede sobrellevar.
          </p>
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌙 Soledad</h1>
          <p className="intro">
            La soledad es el sentimiento de estar solo o desconectado de los demás. Puede tener efectos emocionales importantes.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <p>
            Sentimiento de aislamiento, desconexión o falta de compañía significativa.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas</h2>
          <ul>
            <li>Sentirse aislado o incomprendido.</li>
            <li>Falta de motivación o tristeza frecuente.</li>
            <li>Ansiedad o incomodidad al estar solo.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Busca apoyo emocional en amigos, familiares o profesionales.</li>
            <li>Realiza actividades que te conecten con otros, incluso en línea.</li>
            <li>Practica la autoaceptación y cuida tu bienestar emocional.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 La soledad es parte de la vida, pero no tienes que enfrentarla solo(a).
        </footer>
      </div>
    </div>
  );
};

export default Soledad;
