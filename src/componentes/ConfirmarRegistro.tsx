import { useState, useEffect } from "react";
import { useUserData } from "./UserStore";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function ConfirmarRegistro() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const { setEmail, setName } = useUserData();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    const token = params.get("token");

    if (token) {
      setLoading(true);
      axios
        .post("https://br5fghajvl.execute-api.us-east-2.amazonaws.com/auth/confirm-signUp", { token })
        .then((response) => {
          setLoading(false);
          if (response.data.message === "Usuario creado e inicio de sesión exitoso") {
            alert("Registro exitoso. Redirigiendo...");
            setEmail(response.data.user.Correo);
            setName(response.data.user.Nombre);
            navigate("/abrazo-digital");
          }
        })
        .catch((error) => {
          console.error("Error al registrar el usuario:", error);
          setError("Error al registrar el usuario. Intenta nuevamente.");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setError("Token no válido.");
    }
  }, [search, navigate, setEmail, setName]);

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100" style={{ background: "linear-gradient(135deg, #e3f9f6, #d6e9f7)" }}>
      <div className="card shadow-lg border-0 p-4 text-center" style={{ borderRadius: "20px", backgroundColor: "white", maxWidth: "420px", width: "100%" }}>
        <h3 className="mb-3 text-primary fw-bold">Confirmación de Registro</h3>
        <p className="text-muted mb-4">Estamos procesando tu registro...</p>

        {error && <div className="text-danger mb-3">{error}</div>}

        {loading ? (
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        ) : (
          <div className="mb-3">
            El token es válido y estamos registrando tu cuenta.
          </div>
        )}
      </div>
    </div>
  );
}

export default ConfirmarRegistro;
