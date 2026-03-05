import "../css/globalTopics.css";

const RecursosGratuitos = () => {
  const recursos = [
    {
      nombre: "Línea de la Vida",
      enlace: "https://www.gob.mx/salud/linea-de-la-vida",
      descripcion: "Línea de atención emocional gratuita para quienes necesiten apoyo psicológico o en situaciones de crisis."
    },
    {
      nombre: "Secretaría de Salud - Recursos de salud pública",
      enlace: "https://www.gob.mx/salud",
      descripcion: "Accede a diversos recursos y materiales educativos sobre prevención y cuidado de la salud."
    },
    {
      nombre: "Instituto Mexicano del Seguro Social (IMSS) - Atención en línea",
      enlace: "https://www.imss.gob.mx",
      descripcion: "Consulta servicios de salud, citas médicas y más recursos disponibles en línea para derechohabientes."
    },
    {
      nombre: "Organización Mundial de la Salud (OMS) - Recursos globales",
      enlace: "https://www.who.int",
      descripcion: "Información sobre salud mundial, guías de prevención, control de enfermedades y salud mental."
    }
  ];

  return (
    <div className="topic-layout">
      <div className="topic-container">
        <div className="topic-header">
          <h1>🌟 Recursos gratuitos</h1>
          <p className="intro">
            Aquí encontrarás recursos gratuitos de instituciones y organizaciones que te pueden apoyar en temas de salud física y emocional.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Recursos disponibles</h2>
          <ul>
            {recursos.map((recurso, index) => (
              <li key={index}>
                <a href={recurso.enlace} target="_blank" rel="noopener noreferrer">
                  <b>{recurso.nombre}</b>
                </a> - {recurso.descripcion}
              </li>
            ))}
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Aprovecha estos recursos gratuitos para cuidar tu salud emocional y física.
        </footer>
      </div>
    </div>
  );
};

export default RecursosGratuitos;
