import { useState } from "react";
import "../css/AbrazoDigital.css";

function AbrazoDigital() {
  const [conversacion, setConversacion] = useState([
    { emisor: "ia", texto: "Hola 🌿, soy tu acompañante emocional. ¿Cómo te sientes hoy?", hora: "10:30 a.m." },
  ]);

  const [mensaje, setMensaje] = useState("");

  const handleSendMessage = async () => {
    if (!mensaje.trim()) return;

    const nuevoMensaje = {
      emisor: "usuario",
      texto: mensaje,
      hora: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const nuevaConversacion = [...conversacion, nuevoMensaje];
    setConversacion(nuevaConversacion);
    setMensaje("");

    try {
      const respuestaIA = await fetch("https://api.openai.com/v1/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer <API-KEY>`,
        },
        body: JSON.stringify({
          model: "text-davinci-003",
          prompt: mensaje,
          max_tokens: 150,
          temperature: 0.7,
        }),
      });

      if (!respuestaIA.ok) {
        throw new Error("Hubo un error con la solicitud a la API");
      }

      const data = await respuestaIA.json();
      const respuestaDelIA = data.choices[0]?.text.trim();

      setConversacion([
        ...nuevaConversacion,
        { emisor: "ia", texto: respuestaDelIA, hora: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
      ]);
    } catch (error) {
      console.error("Error al llamar a la API: ", error);
    }
  };

  return (
    <div className="abrazo-digital-container w-100 mt-4 p-3">
      <div className="row align-items-start">
        <div className="col-12 col-md-5 mb-4">
          <div className="welcome-box p-4 rounded shadow-sm">
            <h5 className="welcome-text">
              🌿 Bienvenido(a) a tu espacio de apoyo emocional 🌿 <br /><br />
              Este chat fue creado para ofrecerte un lugar seguro donde puedas expresarte libremente
              y sentirte escuchado. Aquí encontrarás comprensión, acompañamiento y orientación emocional.
              <br /><br />
              No estás solo(a); siempre hay alguien dispuesto a escucharte 💙
            </h5>
          </div>
        </div>

        <div className="col-12 col-md-7">
          <div className="chat-box border rounded p-3 shadow-sm">
            <div className="chat-messages mb-3" style={{ height: "400px", overflowY: "auto" }}>
              {conversacion.map((msg, index) => (
                <div
                  key={index}
                  className={`d-flex pb-3 ${msg.emisor === "usuario" ? "justify-content-end" : "justify-content-start"}`}
                >
                  <div className={`mensaje ${msg.emisor === "usuario" ? "mensaje-usuario" : "mensaje-ia"}`}>
                    <strong>{msg.emisor === "usuario" ? "Tú" : "Consejero"}</strong>
                    <p className="mb-1">{msg.texto}</p>
                    <small className="hora">{msg.hora}</small>
                  </div>
                </div>
              ))}
            </div>

            <div className="input-area bg-white p-2 rounded shadow-sm d-flex align-items-center">
              <input
                type="text"
                className="form-control border-0"
                placeholder="Escribe tu mensaje..."
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <img
                src="/Send.svg"
                alt="Enviar"
                className="button-image ms-2"
                style={{ cursor: "pointer", width: "28px" }}
                onClick={handleSendMessage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AbrazoDigital;
