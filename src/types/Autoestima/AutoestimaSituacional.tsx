
import { Link } from "react-router-dom";
import "../../css/globalTopics.css";

const AutoestimaSituacional = () => {
  const tiposAutoestima = [
    { nombre: "Autoestima Alta", ruta: "/types/autoestima/alta" },
    { nombre: "Autoestima Media", ruta: "/types/autoestima/media" },
    { nombre: "Autoestima Baja", ruta: "/types/autoestima/baja" },
    { nombre: "Autoestima Situacional", ruta: "/types/autoestima/situacional" }
  ];

  return (
    <div className="topic-layout">
      <div className="topic-sidebar">
        <h3 className="sidebar-title">Tipos de Autoestima</h3>
        <ul className="sidebar-list">
          {tiposAutoestima.map((tipo, index) => (
            <li key={index} className="sidebar-item">
              <Link to={tipo.ruta}>{tipo.nombre}</Link>
            </li>
          ))}
        </ul>
        <div className="sidebar-support-box">
          💙 <b>Recuerda:</b> tu autoestima puede variar según las circunstancias. Aprende a mantenerla estable.
        </div>
      </div>

      <div className="topic-container">
        <div className="topic-header">
          <h1>🌿 Autoestima Situacional</h1>
          <p className="intro">
            La valoración personal cambia según la situación o entorno. Puede sentirse segura en algunas áreas y dudosa en otras.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Características</h2>
          <ul>
            <li>Confianza variable según contexto o personas.</li>
            <li>Autocrítica en ciertas situaciones específicas.</li>
            <li>Se siente capaz en algunos ámbitos y inseguro(a) en otros.</li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>🛠️ Cómo mejorarla</h2>
          <ul>
            <li>Identifica los contextos que afectan tu autoestima.</li>
            <li>Fortalece la autovaloración en áreas donde te sientas inseguro(a).</li>
            <li>Practica la autoaceptación y el autoconocimiento constantemente.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌼 Reconoce tu valor en todas las situaciones y trabaja en mantener una autoestima equilibrada.
        </footer>
      </div>
    </div>
  );
};

export default AutoestimaSituacional;
