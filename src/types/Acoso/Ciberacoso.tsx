import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const Ciberacoso = () => {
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
            💙 <b>Recuerda:</b> tu bienestar digital también importa.  
            No permitas que nadie use la tecnología para herirte.  
            No estás solo(a). Aquí te acompañamos.
          </p>
        </div>
      </div>

      
      <div className="topic-container">

        <div className="topic-header">
          <h1>🌐 Ciberacoso</h1>
          <p className="intro">
            El ciberacoso ocurre cuando alguien utiliza medios digitales como
            redes sociales, mensajes, juegos o plataformas en línea para
            intimidar, molestar o dañar emocionalmente a otra persona.  
            La tecnología debe ser un espacio seguro para ti 💙
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 ¿Qué es el ciberacoso?</h2>
          <p>
            Es una forma de acoso que sucede a través de internet o dispositivos
            electrónicos, donde la persona agresora puede hostigar, amenazar,
            difundir rumores o invadir tu privacidad de forma repetitiva.
          </p>
          <p>
            Puede ser especialmente dañino porque sucede en cualquier momento, de forma constante y frecuentemente anónima.
          </p>
        </section>

        <section className="topic-section">
          <h2>📱 Ejemplos comunes</h2>
          <ul>
            <li>Mensajes ofensivos o amenazantes.</li>
            <li>Publicar fotos o videos sin consentimiento.</li>
            <li>Propagar rumores o mentiras en redes.</li>
            <li>Crear cuentas falsas para humillar o acosar.</li>
            <li>Enviar spam agresivo o repetitivo.</li>
            <li>Exclusión digital (bloquear, eliminar o ignorar intencionalmente).</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🔍 Tipos de ciberacoso</h2>
          <ul>
            <li><b>Ciberbullying:</b> acoso entre menores a través de internet.</li>
            <li><b>Hostigamiento digital:</b> mensajes repetitivos que buscan incomodar.</li>
            <li><b>Suplantación de identidad:</b> crear perfiles falsos para hacer daño.</li>
            <li><b>Acoso sexual digital:</b> envío de contenido sexual sin permiso.</li>
            <li><b>Doxxing:</b> filtrar datos personales sin autorización.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ ¿Qué hacer si sufres ciberacoso?</h2>
          <ul>
            <li>No respondas a los mensajes agresivos.</li>
            <li>Bloquea a la persona inmediatamente.</li>
            <li>Toma capturas de pantalla como evidencia.</li>
            <li>Activa la verificación de seguridad en tus cuentas.</li>
            <li>Habla con un adulto, tutor o autoridad si eres menor.</li>
            <li>Si te sientes en peligro, denuncia en tu país o plataforma.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 No estás solo(a). Tu seguridad digital es importante.
        </footer>

      </div>
    </div>
  );
};

export default Ciberacoso;
