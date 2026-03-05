
import { Link } from "react-router-dom";
import "../css/globalTopics.css";

const Acoso = () => {
  const tiposAcoso = [
    { nombre: "Acoso Verbal", ruta: "/types/acoso/verbal" },
    { nombre: "Acoso Laboral", ruta: "/types/acoso/laboral" },
    { nombre: "Acoso Sexual", ruta: "/types/acoso/sexual" },
    { nombre: "Ciberacoso", ruta: "/types/acoso/ciberacoso" }
  ];

  return (
    <div className="topic-layout">
  
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de acoso</h3>

        <ul className="sidebar-list">
          {tiposAcoso.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>

        <div className="sidebar-support-box">
          <p>
            💙 <b>Recuerda:</b> mereces respeto, un ambiente seguro y apoyo.
            No estás solo(a). Estamos contigo.
          </p>
        </div>
      </div>

     
      <div className="topic-container">
        <div className="topic-header">
          <h1>🚫 Prevención y apoyo frente al acoso</h1>
          <p className="intro">
            En este espacio encontrarás información y orientación para reconocer,
            comprender y actuar frente a situaciones de acoso.
          </p>
        </div>

        <section className="topic-section">
          <h2>🌱 ¿Qué es el acoso?</h2>
          <p>
            El acoso se refiere a cualquier comportamiento repetitivo que busca
            intimidar, humillar o dañar emocional o físicamente.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Tipos de acoso más comunes</h2>
          <ul>
            <li><b>Acoso escolar:</b> burlas, agresiones, exclusión.</li>
            <li><b>Acoso laboral:</b> humillación, presión, amenazas.</li>
            <li><b>Acoso sexual:</b> insinuaciones o comentarios no deseados.</li>
            <li><b>Ciberacoso:</b> amenazas o hostigamiento en redes.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ ¿Qué hacer si sufres acoso?</h2>
          <ul>
            <li>Habla con alguien de confianza.</li>
            <li>No respondas con agresión.</li>
            <li>Guarda evidencia en caso de ciberacoso.</li>
            <li>Busca apoyo profesional.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: no estás solo(a). Siempre hay apoyo disponible.
        </footer>
      </div>

    </div>
  );
};

export default Acoso;
