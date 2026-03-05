import "../css/globalTopics.css";

const PsicologosEnLinea = () => {
  const psicologosProfesionales = [
    {
      nombre: "Rob Lefort",
      especialidad: "Terapia individual (ansiedad, duelo, relaciones)",
      link: "https://www.roblefort.com" // Link real
    },
       {
      nombre: "Daniel Dominguez",
      especialidad: "Psicólogo privado (ansiedad, terapia individual, de pareja)",
      link: "https://drloop.com.mx/2018-consultorio-psicologico-daniel-dominguez-psic-psicologo-en-tejupilco-de-hidalgo-edomex/?utm_source=chatgpt.com"
    },
    {
      nombre: "Yenis Santos Cruz",
      especialidad: "Terapia individual, de pareja, pruebas de ansiedad",
      link: "https://www.doctoralia.com.mx/yenis-santos-cruz/psicologo/tejupilco?utm_source=chatgpt.com"
    },
    {
      nombre: "Letty Carreño",
      especialidad: "Psicoterapia clínica (ansiedad, depresión, relaciones)",
      link: "https://www.facebook.com/psicoletty/?locale=es_LA&utm_source=chatgpt.com"
    },
    {
      nombre: "Betsa",
      especialidad: "Psicología, terapia individual, apoyo emocional",
      link: "https://www.superprof.mx/lic-psicologia-quiere-apoyar-para-una-mejor-salud-mental-bienestar-emocional.html?utm_source=chatgpt.com"
    }
  ];

  

  const organizaciones = [
    {
      nombre: "Línea de la Vida",
      especialidad: "Apoyo emocional y psicológico gratuito",
      link: "tel:8009112000", // Enlace telefónico
      descripcion: "Línea gratuita de apoyo emocional y orientación psicológica en situaciones de crisis."
    },
    {
      nombre: "Instituto Mexicano del Seguro Social (IMSS)",
      especialidad: "Servicios de salud mental en línea",
      link: "https://www.imss.gob.mx", // Link real
      descripcion: "Ofrece consultas y apoyo psicológico en línea para derechohabientes."
    },
    {
      nombre: "Organización Mundial de la Salud (OMS)",
      especialidad: "Recursos globales de salud mental",
      link: "https://www.who.int", // Link real
      descripcion: "La OMS proporciona recursos y guías para el cuidado de la salud mental globalmente."
    },
    {
      nombre: "The International Psychology Centre",
      especialidad: "Terapia online en español e inglés",
      link: "https://www.theinternationalpsychologycentre.com" // Link real
    },
    {
      nombre: "Psicólogos Unidos",
      especialidad: "Atención general en línea",
      link: "https://www.psicologosunidos.com" // Link real
    },
    {
      nombre: "Rob Lefort",
      especialidad: "Terapia individual (ansiedad, duelo, relaciones)",
      link: "https://www.roblefort.com" // Link real
    }
  ];

  return (
    <div className="topic-layout">
      <div className="topic-container">
        <div className="topic-header">
          <h1>💻 Psicólogos en línea</h1>
          <p className="intro">
            Encuentra profesionales y organizaciones disponibles para consultas en línea que te pueden apoyar emocionalmente.
          </p>
        </div>

        <section className="topic-section">
          <h2>👨‍⚕️ Psicólogos Profesionales</h2>
          <ul>
            {psicologosProfesionales.map((psico, index) => (
              <li key={index}>
                <b>{psico.nombre}</b> - {psico.especialidad}{" "}
                <a href={psico.link} target="_blank" rel="noopener noreferrer">Consultar</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="topic-section">
          <h2>📌 Organizaciones de Apoyo</h2>
          <ul>
            {organizaciones.map((org, index) => (
              <li key={index}>
                <b>{org.nombre}</b> - {org.especialidad}{" "}
                {org.link.includes("tel:") 
                  ? <a href={org.link}>Llamar</a>
                  : <a href={org.link} target="_blank" rel="noopener noreferrer">Consultar</a>
                }
                {org.descripcion && <p>{org.descripcion}</p>}
              </li>
            ))}
          </ul>
        </section>

        <section className="topic-section">
          <h2>💬 Consejos al contactar</h2>
          <ul>
            <li>Revisa la disponibilidad y horarios de atención.</li>
            <li>Prepara tus dudas o temas que quieras tratar.</li>
            <li>Busca un psicólogo o servicio que se adapte a tus necesidades.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Pedir ayuda es un paso valiente. Nunca dudes en buscar apoyo profesional.
        </footer>
      </div>
    </div>
  );
};

export default PsicologosEnLinea;
