
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const BullyingFisico = () => {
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
            💙 <b>Recuerda:</b> nadie merece ser intimidado.  
            Tu bienestar es importante, habla y busca apoyo.
          </p>
        </div>
      </div>

     
      <div className="topic-container">

        <div className="topic-header">
          <h1>🤕 Bullying Físico</h1>
          <p className="intro">
            El bullying físico implica cualquier agresión directa sobre el cuerpo o pertenencias de una persona. Aprende a identificarlo y actuar.
          </p>
        </div>

        <section className="topic-section">
          <h2>🌱 ¿Qué es el bullying físico?</h2>
          <p>
            Es la intimidación o agresión directa hacia otra persona mediante golpes, empujones, robos o daño a sus pertenencias. Puede suceder en la escuela, trabajo o en espacios públicos.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Ejemplos comunes</h2>
          <ul>
            <li>Golpes, patadas o empujones.</li>
            <li>Robar, dañar o esconder pertenencias.</li>
            <li>Arrastrar, empujar o intimidar físicamente.</li>
            <li>Exclusión forzada de actividades físicas o juegos.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ ¿Qué hacer si sufres bullying físico?</h2>
          <ul>
            <li>Busca ayuda inmediata de un adulto de confianza.</li>
            <li>Aléjate de la situación si es posible.</li>
            <li>Documenta las agresiones: fechas, lugares y testigos.</li>
            <li>Informa a autoridades escolares o responsables del lugar.</li>
            <li>Busca apoyo psicológico si te afecta emocionalmente.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: tu seguridad es prioridad. No estás solo(a). 💙
        </footer>

      </div>

    </div>
  );
};

export default BullyingFisico;
