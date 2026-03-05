
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const BullyingSocial = () => {
  const tiposBullying = [
    { nombre: "Bullying Verbal", ruta: "/types/bullying/verbal" },
    { nombre: "Bullying Físico", ruta: "/types/bullying/fisico" },
    { nombre: "Bullying Social", ruta: "/types/bullying/social" },
    { nombre: "Ciberbullying", ruta: "/types/bullying/cibernetico" }
  ];

  return (
    <div className="topic-layout">

      
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Bullying</h3>
        <ul className="sidebar-list">
          {tiposBullying.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>

        <div className="sidebar-support-box">
          <p>
            💙 <b>Recuerda:</b> nadie merece ser excluido.  
            Tu bienestar social importa, busca apoyo y habla con alguien de confianza.
          </p>
        </div>
      </div>

      
      <div className="topic-container">

        <div className="topic-header">
          <h1>👥 Bullying Social</h1>
          <p className="intro">
            El bullying social consiste en excluir, ignorar o dañar la reputación de alguien dentro de un grupo. Aprende a identificarlo y cómo actuar.
          </p>
        </div>

        <section className="topic-section">
          <h2>🌱 ¿Qué es el bullying social?</h2>
          <p>
            Es un tipo de intimidación donde la víctima es aislada, ignorada, víctima de rumores o humillaciones grupales. Suele ocurrir en escuelas, universidades o entornos sociales.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Ejemplos comunes</h2>
          <ul>
            <li>Exclusión intencional de actividades o grupos.</li>
            <li>Difusión de rumores falsos sobre la persona.</li>
            <li>Humillación frente a compañeros o amigos.</li>
            <li>Ignorar o evitar a alguien sistemáticamente.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ ¿Qué hacer si sufres bullying social?</h2>
          <ul>
            <li>Habla con un adulto de confianza: profesores, padres o tutores.</li>
            <li>No respondas con agresión o retaliación.</li>
            <li>Documenta situaciones y testigos si es posible.</li>
            <li>Busca apoyo emocional y psicológico si lo necesitas.</li>
            <li>Participa en programas de inclusión o prevención en tu entorno.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: mereces respeto y pertenencia. No estás solo(a). 💙
        </footer>

      </div>

    </div>
  );
};

export default BullyingSocial;
