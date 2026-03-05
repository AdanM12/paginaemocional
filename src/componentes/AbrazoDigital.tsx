import { useState, useEffect, useRef } from "react";
import "../css/AbrazoDigital.css";
import Acoso from "../types/Acoso";
import { useUserData } from "./UserStore";

function AbrazoDigital() {
  const [minimizado, setMinimizado] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const { email } = useUserData();

  useEffect(() => {
    if (!email) return;

    const cargarConversacion = async () => {
      try {
        const response = await fetch("https://br5fghajvl.execute-api.us-east-2.amazonaws.com/messages/get-user-messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ Correo: email }),
        });

        const data = await response.json();

        if (!data.mensajes) return;

        const mensajesFormateados = data.mensajes.flatMap((m: { Respuesta: string; Contenido: string; Correo: string; Enviado_en: string | number | Date; }) => {
          const fecha = new Date(m.Enviado_en).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

       
          const mensajeUsuario = {
            emisor: "usuario",
            texto: m.Contenido,
            hora: fecha,
            fecha: new Date(m.Enviado_en),
          };

        
          const mensajeIA = {
            emisor: "ia",
            texto: m.Respuesta,
            hora: fecha,
            fecha: new Date(m.Enviado_en),
          };

          return [mensajeUsuario, mensajeIA]; 
        });

        setConversacion(prev => [
          prev[0],       
          ...mensajesFormateados
        ]);
      } catch (error) {
        console.error("Error cargando conversación:", error);
      }
    };

    cargarConversacion();
  }, [email]);

  const chatRef = useRef<HTMLDivElement | null>(null);

  const [conversacion, setConversacion] = useState([
    {
      emisor: "ia",
      texto: "Hola 🌿, soy tu acompañante emocional. ¿Cómo te sientes hoy?",
      hora: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      fecha: new Date(),
    },
  ]);

  const [temaSeleccionado, setTemaSeleccionado] = useState(localStorage.getItem("tema") || "");

  useEffect(() => {
    console.log("Tema seleccionado:", temaSeleccionado); 
    const handleStorageChange = () => {
      setTemaSeleccionado(localStorage.getItem("tema") || "");
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);


  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [conversacion]);

  const handleSendMessage = async () => {
    if (!mensaje.trim()) return;

    const fechaActual = new Date();
    const nuevoMensaje = {
      emisor: "usuario",
      texto: mensaje,
      hora: fechaActual.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      fecha: fechaActual,
    };

    setConversacion((prev) => [...prev, nuevoMensaje]);
    setMensaje("");

    try {
      const response = await fetch("https://br5fghajvl.execute-api.us-east-2.amazonaws.com/messages/create-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensaje, correo: email }),
      });

      const data = await response.json();

      const fechaIA = new Date();
      setConversacion((prev) => [
        ...prev,
        {
          emisor: "ia",
          texto: data.respuesta || "Lo siento 😔, no entendí tu mensaje. ¿Te gustaría contarme más sobre lo que estás sintiendo?",
          hora: fechaIA.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          fecha: fechaIA,
        },
      ]);
    } catch {
      const fechaError = new Date();
      setConversacion((prev) => [
        ...prev,
        {
          emisor: "ia",
          texto: "Hubo un problema al conectar con el servidor 💭",
          hora: fechaError.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          fecha: fechaError,
        },
      ]);
    }
  };

  return (
    <div className="abrazo-digital-layout d-flex flex-column flex-lg-row align-items-start justify-content-center p-4">
      <div className="main-info text-start p-4 flex-grow-1 me-lg-4">
        {temaSeleccionado === "acoso" ? (
          <Acoso />
        ) : (
          <>
            <h1 className="fw-bold mb-3 text-success-emphasis text-center">
              🌿 Bienvenido(a) a tu espacio de apoyo emocional 🌿
            </h1>

            <p className="fs-5 text-muted text-center">
              Un lugar creado con cariño para acompañarte en tus momentos de reflexión,
              crecimiento y bienestar emocional 💙
            </p>

            <hr className="my-4" />

            <div className="mt-4">
              <h4 className="text-success mb-3">💬 ¿Qué puedes hacer aquí?</h4>
              <ul className="fs-6 text-secondary">
                <li>Expresar lo que sientes sin juicios ni presiones.</li>
                <li>Recibir apoyo emocional cuando necesites un momento de calma.</li>
                <li>Reflexionar sobre tus pensamientos con ayuda de tu acompañante virtual.</li>
                <li>Aprender técnicas para fortalecer tu bienestar emocional.</li>
              </ul>
            </div>

            <div className="mt-5">
              <h4 className="text-success mb-3">❤️ Consejos para aprovechar este espacio</h4>
              <ul className="fs-6 text-secondary">
                <li>Escribe con sinceridad; tus palabras son importantes.</li>
                <li>Tómate tu tiempo, respira y escucha lo que sientes.</li>
                <li>
                  Recuerda: no estás solo(a), pedir apoyo también es una forma de fortaleza.
                </li>
              </ul>
            </div>
          </>
        )}
      </div>

    
      {!minimizado ? (
        <div className={`chat-box`}>
          <div className="chat-controls">
            <button
              className="chat-btn close"
              onClick={() => setMinimizado(true)}
              title="Minimizar chat"
            >
              —
            </button>
          </div>

          <div ref={chatRef} className="chat-messages">
            {conversacion.map((msg, index) => (
              <div
                key={index}
                className={`mensaje-wrapper ${msg.emisor === "usuario" ? "right" : "left"}`}
              >
                <div
                  className={`mensaje ${msg.emisor === "usuario" ? "mensaje-usuario" : "mensaje-ia"}`}
                >
                  <p className="mb-1">{msg.texto}</p>
                  <span className="hora">
                    {msg.hora}
                    {msg.emisor === "usuario" && <span className="checks">✓✓</span>}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="input-area d-flex align-items-center">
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
      ) : (
        <div
          className="chat-bubble"
          onClick={() => setMinimizado(false)}
          title="Abrir chat"
        >
          💬
        </div>
      )}
    </div>
  );
}

export default AbrazoDigital;
