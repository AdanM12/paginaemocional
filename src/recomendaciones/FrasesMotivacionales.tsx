import "../css/globalTopics.css";

const FrasesMotivacionales = () => {
  const frases = [
    "🌟 Cada día es una nueva oportunidad para crecer.",
    "💪 Cree en ti mismo y en tu capacidad para superar desafíos.",
    "🌱 La paciencia y la constancia te llevan lejos.",
    "💛 No estás solo, pedir ayuda es un acto de valentía.",
    "✨ Celebra los pequeños logros, ellos suman grandes avances."
  ];

  return (
    <div className="topic-layout">
      <div className="topic-container">
        <div className="topic-header">
          <h1>💌 Frases Motivacionales</h1>
          <p className="intro">
            Palabras inspiradoras para elevar tu ánimo y mantener la motivación.
          </p>
        </div>

        <section className="topic-section">
          <h2>📌 Frases para tu día</h2>
          <ul>
            {frases.map((frase, index) => (
              <li key={index}>{frase}</li>
            ))}
          </ul>
        </section>

        <section className="topic-section">
          <h2>💬 Consejos para aplicarlas</h2>
          <ul>
            <li>Repite estas frases cuando te sientas desanimado.</li>
            <li>Escribe tus propias frases motivacionales personales.</li>
            <li>Compártelas con amigos o familiares para reforzar el ánimo mutuo.</li>
          </ul>
        </section>

        <footer className="topic-footer">
          🌿 Mantén estas frases cerca, y recuérdalas cuando necesites un impulso emocional.
        </footer>
      </div>
    </div>
  );
};

export default FrasesMotivacionales;
