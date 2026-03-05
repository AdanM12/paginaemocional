import "../css/globalTopics.css";

const ConsejosCalma = () => {
  return (
    <div className="topic-layout">
      <div className="topic-container">
        <div className="topic-header">
          <h1>🧘 Consejos de Calma</h1>
          <p className="intro">
            Estrategias simples para reducir la ansiedad, el estrés y recuperar tu tranquilidad.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Técnicas de calma</h2>
          <ul>
            <li>
              Respirar profundamente contando hasta 4 al inhalar y 4 al exhalar.
              <br />
              <small><i>Recomendado por la Secretaría de Salud para aliviar la ansiedad y mejorar la oxigenación.</i></small>
            </li>
            <li>
              Cierra los ojos y enfócate en sensaciones corporales, como pies apoyados o manos relajadas.
              <br />
              <small><i>Recomendado por el IMSS para mejorar la conciencia corporal y reducir la tensión.</i></small>
            </li>
            <li>
              Escuchar música relajante o sonidos de la naturaleza.
              <br />
              <small><i>Respaldado por la Organización Mundial de la Salud (OMS) para el manejo del estrés y la ansiedad.</i></small>
            </li>
            <li>
              Hacer una pausa de 5 minutos para caminar o estirarte suavemente.
              <br />
              <small><i>Recomendado por la Secretaría de Salud para romper los ciclos de estrés y mejorar la circulación.</i></small>
            </li>
            <li>
              Practicar la meditación guiada o la atención plena (mindfulness).
              <br />
              <small><i>Respaldado por expertos en salud mental y la OMS para promover la calma y reducir los efectos del estrés.</i></small>
            </li>
          </ul>
        </section>

        <section className="topic-section">
          <h2>💬 Consejos adicionales</h2>
          <ul>
            <li>Evita la sobreexposición a noticias o redes sociales que te generen tensión.</li>
            <li>Mantén rutinas de sueño y alimentación regulares.</li>
            <li>Conecta con amigos o familiares cuando sientas ansiedad o agobio.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Recuerda: la calma se entrena día a día, con paciencia y práctica.
        </footer>
      </div>
    </div>
  );
};

export default ConsejosCalma;
