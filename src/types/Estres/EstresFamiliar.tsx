
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const EstresFamiliar = () => {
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
            💙 <b>Recuerda:</b> cuidar tu bienestar familiar también es importante.  
            Si las relaciones o conflictos en casa te afectan, busca apoyo.
          </p>
        </div>
      </div>

     
      <div className="topic-container">

        <div className="topic-header">
          <h1>🏡 Estrés Familiar</h1>
          <p className="intro">
            El estrés familiar ocurre cuando conflictos, responsabilidades o situaciones 
            del hogar generan tensión emocional. Aquí encontrarás información y estrategias para afrontarlo.
          </p>
        </div>

        <section className="topic-section">
          <h2>🌱 ¿Qué es el estrés familiar?</h2>
          <p>
            Es la presión emocional derivada de conflictos, obligaciones o cambios dentro del núcleo familiar, 
            que puede afectar la comunicación, la paciencia y el bienestar general.
          </p>
        </section>

        <section className="topic-section">
          <h2>📚 Ejemplos de estrés familiar</h2>
          <ul>
            <li>Conflictos constantes entre miembros de la familia.</li>
            <li>Presión por cumplir expectativas de padres, hijos o parejas.</li>
            <li>Enfermedades o situaciones difíciles de algún familiar.</li>
            <li>Falta de tiempo para convivencia o cuidado personal dentro del hogar.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Estrategias de manejo</h2>
          <ul>
            <li>Hablar abierta y calmadamente con los miembros de la familia.</li>
            <li>Establecer límites y tiempos de descanso personales.</li>
            <li>Buscar apoyo externo: amigos, profesionales o grupos de ayuda.</li>
            <li>Practicar técnicas de relajación en casa.</li>
            <li>Organizar tareas y responsabilidades de forma equilibrada.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: tu bienestar en el hogar es fundamental. No estás solo(a).
        </footer>

      </div>

    </div>
  );
};

export default EstresFamiliar;
