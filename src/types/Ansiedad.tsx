
import { Link } from "react-router-dom";
import "../css/globalTopics.css";

const Ansiedad = () => {
  const tiposAnsiedad = [
    { nombre: "Ansiedad Generalizada", ruta: "/types/ansiedad/generalizada" },
    { nombre: "Ansiedad Social", ruta: "/types/ansiedad/social" },
    { nombre: "Ansiedad Académica", ruta: "/types/ansiedad/academica" },
    { nombre: "Ansiedad Emocional", ruta: "/types/ansiedad/emocional" }
  ];

  return (
    <div className="topic-layout">
    
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Ansiedad</h3>
        <ul className="sidebar-list">
          {tiposAnsiedad.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>

        <div className="sidebar-support-box">
          <p>
            💙 <b>Recuerda:</b> la ansiedad es una emoción natural. 
            Reconócela, aprende a gestionarla y busca apoyo cuando lo necesites.
          </p>
        </div>
      </div>

      
      <div className="topic-container">
        <div className="topic-header">
          <h1>🌿 Ansiedad: Comprender y Gestionar</h1>
          <p className="intro">
            Aprende a identificar los diferentes tipos de ansiedad, sus síntomas 
            y cómo manejarlos de manera saludable. 💙
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 ¿Qué es la ansiedad?</h2>
          <p>
            La ansiedad es una reacción normal ante situaciones estresantes o 
            desconocidas. Se vuelve problemática cuando interfiere con tu vida diaria.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas comunes</h2>
          <ul>
            <li>Preocupación excesiva o sensación de peligro constante.</li>
            <li>Tensión muscular, palpitaciones o sudoración.</li>
            <li>Dificultad para concentrarse o dormir.</li>
            <li>Inquietud, irritabilidad o cambios de humor.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Identifica los detonantes de tu ansiedad.</li>
            <li>Practica técnicas de relajación y respiración.</li>
            <li>Mantén hábitos saludables de sueño, alimentación y ejercicio.</li>
            <li>Habla con alguien de confianza o busca apoyo profesional.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: gestionar la ansiedad es cuidar de tu bienestar. No estás solo(a).
        </footer>
      </div>
    </div>
  );
};

export default Ansiedad;
