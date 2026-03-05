
import { Link } from "react-router-dom";
import "../css/globalTopics.css";

const Bullying = () => {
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
          <h1>🎒 Prevención y apoyo frente al Bullying</h1>
          <p className="intro">
            Aquí encontrarás información para reconocer, entender y actuar frente
            a situaciones de bullying. Nadie debería sentirse solo(a). 💙
          </p>
        </div>

        <section className="topic-section">
          <h2>🌱 ¿Qué es el bullying?</h2>
          <p>
            El bullying es un comportamiento repetitivo de intimidación, maltrato
            o exclusión entre pares, que puede ser físico, verbal, social o digital.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Tipos de bullying más comunes</h2>
          <ul>
            <li><b>Físico:</b> golpes, empujones, robos, daños a pertenencias.</li>
            <li><b>Verbal:</b> insultos, burlas, apodos ofensivos, amenazas.</li>
            <li><b>Social:</b> exclusión, difusión de rumores, humillación grupal.</li>
            <li><b>Cibernético:</b> hostigamiento, difusión de contenido o amenazas online.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ ¿Qué hacer si sufres bullying?</h2>
          <ul>
            <li>Habla con un adulto de confianza: padres, profesores o tutores.</li>
            <li>No respondas con agresión, mantén la calma.</li>
            <li>Documenta situaciones: fechas, mensajes o fotos.</li>
            <li>Busca apoyo profesional si te afecta emocionalmente.</li>
            <li>Participa en programas de prevención o denuncia según corresponda.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: mereces respeto y seguridad. No estás solo(a).
        </footer>

      </div>

    </div>
  );
};

export default Bullying;
