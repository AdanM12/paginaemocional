import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AcosoVerbal = () => {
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
            💙 <b>Recuerda:</b> tus palabras importan, tus emociones valen,
            y siempre mereces respeto. Aquí estamos contigo.
          </p>
        </div>

      </div>
      

     
      <div className="topic-container">

        <div className="topic-header">
          <h1>🗣️ Acoso Verbal: Identificación y Apoyo</h1>
          <p className="intro">
            El acoso verbal puede parecer “solo palabras”, pero puede causar un daño
            emocional profundo. Aquí encontrarás información clara y apoyo.
          </p>
        </div>

        <section className="topic-section">
          <h2>🌱 ¿Qué es el acoso verbal?</h2>
          <p>
            El acoso verbal es un tipo de violencia emocional donde una persona utiliza
            palabras o expresiones para humillar, intimidar, manipular o dañar a otra
            de manera repetitiva.
          </p>
        </section>

        <section className="topic-section">
          <h2>💬 Ejemplos de acoso verbal</h2>
          <ul>
            <li>Insultos o apodos ofensivos.</li>
            <li>Comentarios que ridiculizan tu apariencia o personalidad.</li>
            <li>Amenazas directas o indirectas.</li>
            <li>Gritos, tono agresivo o intimidante.</li>
            <li>Burlas constantes disfrazadas de “broma”.</li>
            <li>Humillaciones en público o privado.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ ¿Qué hacer si sufres acoso verbal?</h2>
          <ul>
            <li>Establece límites y expresa que el comportamiento no es aceptable.</li>
            <li>Aléjate del agresor si te es posible.</li>
            <li>Habla con alguien en quien confíes.</li>
            <li>Anota o guarda evidencia si ocurre en escuela, trabajo o redes.</li>
            <li>Busca ayuda profesional si te afecta emocionalmente.</li>
            <li>Reporta a las autoridades correspondientes si es necesario.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: mereces respeto, tranquilidad y un entorno seguro. No estás solo(a).
        </footer>

      </div>
    </div>
  );
};

export default AcosoVerbal;
