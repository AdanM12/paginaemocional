
import { Link } from "react-router-dom";
import "../css/globalTopics.css";

const Estres = () => {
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
          <p>
            💙 <b>Recuerda:</b> el estrés es normal, pero tu bienestar importa.  
            Reconócelo, aprende a manejarlo y busca apoyo cuando lo necesites.
          </p>
        </div>
      </div>

    
      <div className="topic-container">
        <div className="topic-header">
          <h1>🌿 Estrés: Reconocer y Manejar</h1>
          <p className="intro">
            Aquí encontrarás información para identificar los diferentes tipos de estrés,
            sus síntomas y formas de manejarlo. 💙
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 ¿Qué es el estrés?</h2>
          <p>
            El estrés es la respuesta del cuerpo y la mente ante situaciones
            desafiantes. Puede afectar tu bienestar físico y emocional si
            no se gestiona adecuadamente.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Síntomas comunes</h2>
          <ul>
            <li>Fatiga, tensión muscular o dolores de cabeza.</li>
            <li>Irritabilidad, ansiedad o cambios de humor.</li>
            <li>Dificultad para concentrarse o tomar decisiones.</li>
            <li>Problemas de sueño o cambios en el apetito.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Identifica los factores que generan estrés.</li>
            <li>Practica técnicas de relajación: respiración, meditación o yoga.</li>
            <li>Mantén hábitos saludables de sueño y alimentación.</li>
            <li>Realiza actividad física para liberar tensión.</li>
            <li>Habla con alguien de confianza o busca apoyo profesional.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: manejar el estrés es cuidar de ti. No estás solo(a).
        </footer>
      </div>

    </div>
  );
};

export default Estres;
