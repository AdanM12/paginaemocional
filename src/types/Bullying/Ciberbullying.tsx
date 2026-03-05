
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const Ciberbullying = () => {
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
            💙 <b>Recuerda:</b> tu seguridad digital importa.  
            No permitas que nadie te hostigue online. Busca apoyo y habla con alguien de confianza.
          </p>
        </div>
      </div>

      
      <div className="topic-container">

        <div className="topic-header">
          <h1>🌐 Ciberbullying</h1>
          <p className="intro">
            El ciberbullying es la intimidación, acoso o humillación a través de medios digitales como redes sociales, chats o juegos online.
          </p>
        </div>

        <section className="topic-section">
          <h2>🌱 ¿Qué es el ciberbullying?</h2>
          <p>
            Es una forma de acoso que se realiza mediante internet o dispositivos electrónicos, incluyendo mensajes, publicaciones, fotos o videos con intención de dañar emocionalmente a la víctima.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Ejemplos comunes</h2>
          <ul>
            <li>Enviar mensajes ofensivos o amenazantes.</li>
            <li>Publicar fotos o videos sin consentimiento.</li>
            <li>Difundir rumores o mentiras online.</li>
            <li>Crear perfiles falsos para hostigar.</li>
            <li>Exclusión digital: bloquear o ignorar intencionalmente.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ ¿Qué hacer si sufres ciberbullying?</h2>
          <ul>
            <li>No respondas a los mensajes agresivos.</li>
            <li>Bloquea al agresor y ajusta tus configuraciones de privacidad.</li>
            <li>Documenta todo: captura de pantalla, fechas y lugares.</li>
            <li>Habla con un adulto de confianza o autoridad.</li>
            <li>Busca apoyo emocional y profesional si te afecta.</li>
            <li>Denuncia el comportamiento si es necesario según la plataforma o país.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: tu bienestar digital es prioridad. No estás solo(a). 💙
        </footer>

      </div>

    </div>
  );
};

export default Ciberbullying;
