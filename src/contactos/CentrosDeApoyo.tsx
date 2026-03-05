import "../css/globalTopics.css";

const CentrosDeApoyo = () => {
  const centros = [
    {
      nombre: "Secretaría de Salud",
      contacto: "https://www.gob.mx/salud",
      descripcion: "Coordina la política pública en salud y proporciona información oficial sobre salud pública en México."
    },
    {
      nombre: "Instituto Mexicano del Seguro Social (IMSS)",
      contacto: "https://www.imss.gob.mx",
      descripcion: "Ofrece servicios médicos, hospitalarios y sociales a trabajadores y sus familias en México."
    },
    {
      nombre: "Línea de la Vida",
      contacto: "https://www.gob.mx/salud/linea-de-la-vida",
      descripcion: "Línea de atención para quienes necesitan apoyo emocional y orientación en situaciones de crisis."
    },
    {
      nombre: "Organización Mundial de la Salud (OMS)",
      contacto: "https://www.who.int",
      descripcion: "Lidera los esfuerzos globales para mejorar la salud y establece directrices sanitarias internacionales."
    }
  ];

  return (
    <div className="topic-layout">
      <div className="topic-container">
        <h1>🏥 Centros de Apoyo</h1>
        <p className="intro">
          Aquí puedes encontrar diferentes centros y organizaciones que ofrecen apoyo en temas de salud y bienestar emocional.
        </p>
        
        <section className="topic-section">
          <h2>📌 Lista de centros de apoyo</h2>
          <ul>
            {centros.map((centro, index) => (
              <li key={index}>
                <b>{centro.nombre}</b> - {centro.descripcion}{" "}
                <a href={centro.contacto} target="_blank" rel="noopener noreferrer">
                  Consultar
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="topic-section">
          <h2>💬 Consejos al contactar</h2>
          <ul>
            <li>Visita las páginas oficiales para más información y recursos disponibles.</li>
            <li>Consulta las líneas de atención para orientación o apoyo emocional inmediato.</li>
            <li>Asegúrate de conocer los horarios de atención y los servicios específicos que ofrecen.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 La salud mental es tan importante como la salud física. No dudes en buscar apoyo cuando lo necesites.
        </footer>
      </div>
    </div>
  );
};

export default CentrosDeApoyo;
