import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useUserData } from "./UserStore";

function Login() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const { setEmail, setName } = useUserData();

  const handleLogin = async () => {
    if (correo && password) {
      try {
        const response = await axios.post('https://br5fghajvl.execute-api.us-east-2.amazonaws.com/auth/login', { Correo:correo, Contrasena:password });

        if (response.data.message === 'Inicio de sesión exitoso') {
          setEmail(correo);
          setName(response.data.user.Nombre);
          navigate('/abrazo-digital');
        } else {
          alert('Credenciales incorrectas');
        }
      } catch (error) {
        console.error('Error en el inicio de sesión:', error);
        alert('Hubo un error al intentar iniciar sesión');
      }
    } else {
      alert("Por favor, completa todos los campos 🌸");
    }
  };

  const handleBack = () => {
    navigate("/"); 
  };

  const handleForgotPassword = () => {
    navigate("/recuperar-contrasena");  
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100" style={{ background: "linear-gradient(135deg, #e3f9f6, #d6e9f7)" }}>
      <div className="card shadow-lg border-0 p-4 text-center" style={{ borderRadius: "20px", backgroundColor: "white", maxWidth: "420px", width: "100%" }}>
        <h3 className="mb-3 text-primary fw-bold">💙 Bienvenido(a) a Abrazo Digital</h3>
        <p className="text-muted mb-4">Un espacio donde puedes encontrar apoyo, escucha y serenidad. Inicia sesión para comenzar este viaje emocional 🌷.</p>

        <div className="text-start mb-3">
          <label className="form-label">Correo electrónico</label>
          <input type="email" className="form-control" placeholder="ejemplo@gmail.com" value={correo} onChange={(e) => setCorreo(e.target.value)} />
        </div>

        <div className="text-start mb-4">
          <label className="form-label">Contraseña</label>
          <input type="password" className="form-control" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <div className="d-flex flex-column">
          <button className="btn btn-success mb-3" onClick={handleLogin} style={{ borderRadius: "25px", backgroundColor: "#7ed6c8", border: "none", fontWeight: "600" }}>Iniciar sesión 💫</button>
          <button className="btn btn-outline-primary" onClick={handleBack} style={{ borderRadius: "25px", fontWeight: "600" }}>Volver</button>
        </div>

        <p className="mt-4 text-muted" style={{ fontSize: "0.9rem" }}>Recuerda: pedir ayuda también es una forma de valentía 💛</p>
        
       
        <p className="mt-2 text-primary" style={{ cursor: "pointer", fontSize: "0.9rem" }} onClick={handleForgotPassword}>¿Olvidaste la contraseña?</p>
      </div>
    </div>
  );
}

export default Login;
