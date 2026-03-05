
import { Link } from "react-router-dom";
import "../css/globalTopics.css";

const Depresion = () => {
  const tiposDepresion = [
    { nombre: "Depresión Mayor", ruta: "/types/depresion/mayor" },
    { nombre: "Depresión Persistente", ruta: "/types/depresion/persistente" },
    { nombre: "Depresión Postparto", ruta: "/types/depresion/postparto" },
    { nombre: "Depresión Situacional", ruta: "/types/depresion/situacional" },
  ];

  return (
    <div className="topic-layout">

      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Depresión</h3>
        <ul className="sidebar-list">
          {tiposDepresion.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>

        <div className="sidebar-support-box">
          <p>
            💙 <b>Recuerda:</b> la depresión es tratable. Reconócela, busca apoyo y cuida tu bienestar.
          </p>
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="topic-container">
        <div className="topic-header">
          <h1>🌿 Depresión: Comprender y Gestionar</h1>
          <p className="intro">
            Aprende sobre los diferentes tipos de depresión, sus síntomas y cómo buscar ayuda adecuada. 💙
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 ¿Qué es la depresión?</h2>
          <p>
            La depresión es un trastorno del estado de ánimo que afecta la manera en que te sientes, piensas y actúas. 
            Puede generar tristeza intensa, pérdida de interés y afectación en la vida diaria.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas comunes</h2>
          <ul>
            <li>Tristeza persistente o sensación de vacío.</li>
            <li>Pérdida de interés o placer en actividades.</li>
            <li>Cambios en el apetito o sueño.</li>
            <li>Dificultad para concentrarse o tomar decisiones.</li>
            <li>Fatiga o falta de energía.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Busca apoyo profesional: psicólogo o psiquiatra.</li>
            <li>Habla con familiares o amigos de confianza.</li>
            <li>Mantén hábitos saludables de sueño, alimentación y ejercicio.</li>
            <li>Participa en actividades que te hagan sentir bien y conectado con otros.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 La depresión es tratable. Buscar ayuda es un paso de cuidado y valentía.
        </footer>
      </div>
    </div>
  );
};

export default Depresion;
