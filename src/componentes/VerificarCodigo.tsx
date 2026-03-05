import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function VerificarCodigo() {
  const navigate = useNavigate();
  const location = useLocation();
  const { correo, hash } = location.state || {}; 

  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerificarCodigo = async () => {
    if (codigo) {
      setLoading(true); 
      setError(""); 
      try {
       
        const response = await axios.post("https://br5fghajvl.execute-api.us-east-2.amazonaws.com/auth/verify-code", {
          hash: hash,
          codigo: codigo
        });

        if (response.data.valido) {
          alert("Código verificado con éxito. Ahora puedes cambiar tu contraseña.");
          navigate("/cambiar-contrasena", { state: { correo } });
        } else {
          alert("El código es incorrecto. Intenta nuevamente.");
        }
      } catch (error) {
        console.error("Error al verificar el código:", error);
        setError("Hubo un error al intentar verificar el código. Intenta nuevamente.");
      } finally {
        setLoading(false);
      }
    } else {
      setError("Por favor ingresa el código de verificación.");
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100" style={{ background: "linear-gradient(135deg, #e3f9f6, #d6e9f7)" }}>
      <div className="card shadow-lg border-0 p-4 text-center" style={{ borderRadius: "20px", backgroundColor: "white", maxWidth: "420px", width: "100%" }}>
        <h3 className="mb-3 text-primary fw-bold">Verificar Código</h3>
        <p className="text-muted mb-4">Ingresa el código de recuperación que te enviamos por correo.</p>

        <div className="text-start mb-3">
          <label className="form-label">Código de verificación</label>
          <input
            type="text"
            className="form-control"
            placeholder="Ingresa el código"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            required
          />
        </div>

     
        {error && <div className="text-danger mb-3">{error}</div>}

        <button
          className="btn btn-success mb-3"
          onClick={handleVerificarCodigo}
          style={{ borderRadius: "25px", backgroundColor: "#7ed6c8", border: "none", fontWeight: "600" }}
          disabled={loading}
        >
          {loading ? "Verificando..." : "Verificar código 💌"}
        </button>
      </div>
    </div>
  );
}

export default VerificarCodigo;
