import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AcosoLaboral = () => {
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
            💙 <b>Recuerda:</b> tu bienestar laboral importa.  
            Si te hacen sentir menos, humillado(a) o presionado(a), no estás solo(a).  
            Mereces respeto y un ambiente sano.
          </p>
        </div>
      </div>

    
      <div className="topic-container">

        <div className="topic-header">
          <h1>💼 Acoso laboral (Mobbing)</h1>
          <p className="intro">
            El acoso laboral ocurre cuando una persona o grupo ejerce presión,
            hostigamiento, humillación o agresiones constantes en el lugar de trabajo.
            Ningún empleo justifica que alguien te haga sentir menos. 💙
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 ¿Qué es el acoso laboral?</h2>
          <p>
            Es un comportamiento repetitivo que afecta emocionalmente, psicológicamente
            o profesionalmente a una persona dentro del ambiente de trabajo. Puede venir
            de un jefe, un compañero o incluso un subordinado.
          </p>
        </section>

        <section className="topic-section">
          <h2>📚 Ejemplos comunes</h2>
          <ul>
            <li>Humillaciones frente a compañeros.</li>
            <li>Asignar tareas imposibles o absurdas para hacer quedar mal.</li>
            <li>Amenazas de despido sin motivo.</li>
            <li>Ignorar, excluir o aislar a la persona.</li>
            <li>Cargar de tareas excesivas como castigo.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🔍 Señales para detectarlo</h2>
          <ul>
            <li>Te sientes constantemente ansioso(a) al ir al trabajo.</li>
            <li>Recibes críticas destructivas sin justificación.</li>
            <li>Notas que te excluyen de reuniones o decisiones.</li>
            <li>Te asignan responsabilidades injustas o humillantes.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer si sufres acoso laboral</h2>
          <ul>
            <li>Habla con recursos humanos o un superior de confianza.</li>
            <li>Documenta todo: fechas, mensajes, situaciones.</li>
            <li>No enfrentes solo(a) al agresor si te hace sentir inseguro(a).</li>
            <li>Busca apoyo psicológico si te está afectando emocionalmente.</li>
            <li>Conoce tus derechos laborales en tu país.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 No estás solo(a). Mereces un trabajo donde te respeten.
        </footer>

      </div>
    </div>
  );
};

export default AcosoLaboral;
