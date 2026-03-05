import "../css/globalTopics.css";

const EjerciciosRespiracion = () => {
  return (
    <div className="topic-container">
      <div className="topic-header">
        <h1>💨 Ejercicios de Respiración</h1>
        <p className="intro">
          La respiración consciente ayuda a reducir la ansiedad, el estrés y mejorar tu bienestar general.
        </p>
      </div>

      <section className="topic-section">
        <h2>📌 Beneficios</h2>
        <ul>
          <li>Reduce tensión y estrés.</li>
          <li>Mejora la concentración y claridad mental.</li>
          <li>Favorece la relajación y calma emocional.</li>
          <li>Ayuda a manejar emociones intensas.</li>
        </ul>
      </section>

      <section className="topic-section">
        <h2>🛠️ Ejercicios prácticos</h2>
        <ul>
          <li>
            <b>Respiración profunda:</b> Inhala contando 4 segundos, mantén 4, exhala 6 segundos. Repite 5 veces.
            <br />
            <small><i>Recomendado por la Secretaría de Salud para reducir el estrés y mejorar la oxigenación cerebral.</i></small>
          </li>
          <li>
            <b>Respiración abdominal:</b> Coloca una mano en el abdomen, inhala llenando el abdomen de aire y exhala lentamente.
            <br />
            <small><i>Recomendado por el IMSS como una técnica para aliviar tensiones y mejorar la función respiratoria.</i></small>
          </li>
          <li>
            <b>Respiración 4-7-8:</b> Inhala 4, mantén 7, exhala 8. Repite 4 veces para relajarte profundamente.
            <br />
            <small><i>Respaldado por la Organización Mundial de la Salud (OMS) para el manejo de la ansiedad y mejora del sueño.</i></small>
          </li>
          <li>
            <b>Respiración consciente:</b> Observa tu respiración sin cambiarla, nota el flujo de aire entrando y saliendo.
            <br />
            <small><i>Recomendado por expertos en mindfulness y salud mental para promover la relajación y aumentar la conciencia corporal.</i></small>
          </li>
        </ul>
      </section>

      <footer className="topic-footer">
        🌿 Practicar regularmente estos ejercicios fortalece tu bienestar emocional y físico.
      </footer>
    </div>
  );
};

export default EjerciciosRespiracion;
