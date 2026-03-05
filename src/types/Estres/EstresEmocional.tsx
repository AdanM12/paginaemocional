
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const EstresEmocional = () => {
  const tiposEstres = [
    { nombre: "Estrés Laboral", ruta: "/types/estres/laboral" },
    { nombre: "Estrés Académico", ruta: "/types/estres/academico" },
    { nombre: "Estrés Emocional", ruta: "/types/estres/emocional" },
    { nombre: "Estrés Familiar", ruta: "/types/estres/familiar" }
  ];

  return (
    <div className="topic-layout">
    
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Estrés</h3>
        <ul className="sidebar-list">
          {tiposEstres.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>

        <div className="sidebar-support-box">
          💙 <b>Recuerda:</b> tus emociones importan. Aprende a reconocer y gestionar tu estrés emocional.
        </div>
      </div>

      
      <div className="topic-container">
        <div className="topic-header">
          <h1>🧠 Estrés Emocional</h1>
          <p className="intro">
            El estrés emocional surge cuando sientes que las demandas de la vida superan tu capacidad de afrontamiento.
            Puede generar ansiedad, irritabilidad o cambios de humor. 💙
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Señales de estrés emocional</h2>
          <ul>
            <li>Ansiedad constante o sensación de tensión.</li>
            <li>Irritabilidad o cambios bruscos de humor.</li>
            <li>Dificultad para concentrarte o tomar decisiones.</li>
            <li>Sentimientos de sobrecarga o agotamiento emocional.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Cómo manejarlo</h2>
          <ul>
            <li>Practica técnicas de relajación: respiración profunda, meditación o mindfulness.</li>
            <li>Habla con alguien de confianza sobre lo que sientes.</li>
            <li>Establece límites y aprende a decir “no” cuando sea necesario.</li>
            <li>Realiza actividad física regularmente para liberar tensión.</li>
            <li>Busca apoyo profesional si el estrés emocional es intenso o persistente.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Reconocer y gestionar tu estrés emocional te ayuda a cuidar tu bienestar integral.
        </footer>
      </div>
    </div>
  );
};

export default EstresEmocional;
