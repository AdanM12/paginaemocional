import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function RecuperarContrasena() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState("");

  const handleRecuperar = () => {
    if (correo) {
      setLoading(true);
      setError("");

      axios
        .post("https://br5fghajvl.execute-api.us-east-2.amazonaws.com/auth/forgot-password", {
          Correo_electronico: correo,
        })
        .then((response) => {
          if (response.data.message === "Correo enviado correctamente") {
            alert("Revisa tu correo para restablecer tu contraseña, no olvides revisar la bandeja de spam.");
            navigate("/verificar-codigo", { state: { correo: correo, hash: response.data.hash } });
          } else {
            alert("Error al enviar el correo. Intenta nuevamente.");
          }
        })
        .catch((error) => {
          console.error("Error al enviar el correo:", error);
          setError("Hubo un error al intentar enviar el correo de recuperación. Intenta nuevamente.");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setError("Por favor, ingresa tu correo electrónico.");
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100" style={{ background: "linear-gradient(135deg, #e3f9f6, #d6e9f7)" }}>
      <div className="card shadow-lg border-0 p-4 text-center" style={{ borderRadius: "20px", backgroundColor: "white", maxWidth: "420px", width: "100%" }}>
        <h3 className="mb-3 text-primary fw-bold">Recupera tu contraseña</h3>
        <p className="text-muted mb-4">Ingresa tu correo electrónico para recibir un enlace de recuperación.</p>

        <div className="text-start mb-3">
          <label className="form-label">Correo electrónico</label>
          <input
            type="email"
            className="form-control"
            placeholder="ejemplo@gmail.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />
        </div>

        
        {error && <div className="text-danger mb-3">{error}</div>}

        <button
          className="btn btn-success mb-3"
          onClick={handleRecuperar}
          style={{ borderRadius: "25px", backgroundColor: "#7ed6c8", border: "none", fontWeight: "600" }}
          disabled={loading} 
        >
          {loading ? "Enviando..." : "Enviar enlace de recuperación 💌"}
        </button>
      </div>
    </div>
  );
}

export default RecuperarContrasena;
