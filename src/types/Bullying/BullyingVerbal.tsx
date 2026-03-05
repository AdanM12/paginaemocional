
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const BullyingVerbal = () => {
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
          <h1>🗣️ Bullying Verbal</h1>
          <p className="intro">
            Insultos, apodos ofensivos o amenazas pueden causar daño emocional.
          </p>
        </div>

        <section className="topic-section">
          <h2>🌱 ¿Qué es el bullying verbal?</h2>
          <p>
            Es el uso de palabras para humillar, intimidar o dañar emocionalmente
            a otra persona de manera repetitiva.
          </p>
        </section>

        <section className="topic-section">
          <h2>📚 Ejemplos</h2>
          <ul>
            <li>Insultos o apodos ofensivos.</li>
            <li>Burlas constantes.</li>
            <li>Comentarios hirientes sobre apariencia o personalidad.</li>
            <li>Amenazas verbales.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Qué hacer</h2>
          <ul>
            <li>Habla con alguien de confianza.</li>
            <li>No respondas con agresión.</li>
            <li>Documenta los incidentes.</li>
            <li>Busca apoyo profesional si es necesario.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Mereces respeto y seguridad. No estás solo(a).
        </footer>

      </div>

    </div>
  );
};

export default BullyingVerbal;
