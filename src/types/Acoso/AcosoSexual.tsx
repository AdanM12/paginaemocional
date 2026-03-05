import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AcosoSexual = () => {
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
            💙 <b>Recuerda:</b> tu cuerpo y tu espacio merecen respeto.  
            No tienes que tolerar insinuaciones, contacto o comentarios
            que te hagan sentir incómodo(a).  
            No estás solo(a). Estamos contigo.
          </p>
        </div>
      </div>

      
      <div className="topic-container">

        <div className="topic-header">
          <h1>🚫 Acoso Sexual</h1>
          <p className="intro">
            El acoso sexual es cualquier conducta de naturaleza sexual
            no deseada que genera incomodidad, intimidación, humillación
            o afectación emocional.  
            Tu seguridad y bienestar son prioridad. 💙
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 ¿Qué es el acoso sexual?</h2>
          <p>
            Se refiere a cualquier comportamiento verbal, físico o visual con
            intención sexual que no ha sido solicitado y que afecta la dignidad,
            la integridad o la tranquilidad de una persona.
          </p>
          <p>
            Puede ocurrir en el trabajo, la escuela, la calle, redes sociales o
            incluso en espacios familiares.
          </p>
        </section>

        <section className="topic-section">
          <h2>📚 Ejemplos comunes</h2>
          <ul>
            <li>Comentarios sexuales hacia tu cuerpo o forma de vestir.</li>
            <li>Miradas lascivas o gestos obscenos.</li>
            <li>Intentos de contacto físico no deseado.</li>
            <li>Mensajes o fotos de contenido sexual sin consentimiento.</li>
            <li>Chistes o insinuaciones incómodas repetidas.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🔍 Tipos de acoso sexual</h2>
          <ul>
            <li><b>Verbal:</b> comentarios, insinuaciones, bromas sexuales.</li>
            <li><b>No verbal:</b> gestos, miradas sugerentes, exhibicionismo.</li>
            <li><b>Físico:</b> tocamientos, acercamientos forzados.</li>
            <li><b>Digital:</b> mensajes, fotos, videos sin consentimiento.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ ¿Qué hacer si sufres acoso sexual?</h2>
          <ul>
            <li>Establece límites claros y directos si te sientes seguro(a).</li>
            <li>Guarda evidencia si el acoso es digital o repetitivo.</li>
            <li>Habla con una autoridad, familiar o persona de confianza.</li>
            <li>No enfrentes a la persona si te genera miedo o inseguridad.</li>
            <li>Busca apoyo profesional si te afecta emocionalmente.</li>
            <li>En algunos países puedes denunciar legalmente: infórmate sobre tus derechos.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 No estás solo(a). Tu seguridad importa.
        </footer>
      </div>

    </div>
  );
};

export default AcosoSexual;
