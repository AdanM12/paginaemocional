import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function CambiarContrasena() {
  const navigate = useNavigate();
  const location = useLocation();
  const { correo } = location.state || {};  
  
  const [nuevaPassword, setNuevaPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [loading, setLoading] = useState(false);  
  const [error, setError] = useState("");  
  const handleCambiarContrasena = async () => {
    if (nuevaPassword === confirmarPassword) {
      setLoading(true);  

      try {
        const response = await axios.post('https://br5fghajvl.execute-api.us-east-2.amazonaws.com/auth/reset-password', {
          Correo: correo,
          Contrasena_nueva: nuevaPassword
        });

        if (response.data.message === 'Contraseña cambiada exitosamente') {
          alert("Tu contraseña ha sido cambiada exitosamente.");
          navigate("/login");
        } else {
          alert('Error al cambiar la contraseña');
        }
      } catch (error) {
        console.error('Error al cambiar la contraseña:', error);
        setError('Hubo un error al intentar cambiar tu contraseña');
      } finally {
        setLoading(false);  
      }
    } else {
      setError("Las contraseñas no coinciden.");
    }
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100" style={{ background: "linear-gradient(135deg, #e3f9f6, #d6e9f7)" }}>
      <div className="card shadow-lg border-0 p-4 text-center" style={{ borderRadius: "20px", backgroundColor: "white", maxWidth: "420px", width: "100%" }}>
        <h3 className="mb-3 text-primary fw-bold">Cambiar Contraseña</h3>
        <p className="text-muted mb-4">Ingresa tu nueva contraseña.</p>

        <div className="text-start mb-3">
          <label className="form-label">Nueva contraseña</label>
          <input
            type="password"
            className="form-control"
            placeholder="••••••••"
            value={nuevaPassword}
            onChange={(e) => setNuevaPassword(e.target.value)}
            required
          />
        </div>

        <div className="text-start mb-4">
          <label className="form-label">Confirmar nueva contraseña</label>
          <input
            type="password"
            className="form-control"
            placeholder="••••••••"
            value={confirmarPassword}
            onChange={(e) => setConfirmarPassword(e.target.value)}
            required
          />
        </div>

   
        {error && <div className="text-danger mb-3">{error}</div>}

        <button
          className="btn btn-success mb-3"
          onClick={handleCambiarContrasena}
          style={{ borderRadius: "25px", backgroundColor: "#7ed6c8", border: "none", fontWeight: "600" }}
          disabled={loading}
        >
          {loading ? "Cambiando..." : "Cambiar contraseña 💫"}
        </button>
      </div>
    </div>
  );
}

export default CambiarContrasena;
