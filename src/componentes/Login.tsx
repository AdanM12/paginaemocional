import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (correo && password) {
      try {
       
        const response = await axios.post('http://localhost:5000/login', { correo, password });

        if (response.data.message === 'Inicio de sesión exitoso') {
        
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
    navigate("/");  // Redirige al componente ChooseLogin.tsx
  };

  return (
    <div className="container d-flex flex-column align-items-center justify-content-center vh-100" style={{ background: "linear-gradient(135deg, #e3f9f6, #d6e9f7)" }}>
      <div className="card shadow-lg border-0 p-4 text-center" style={{ borderRadius: "20px", backgroundColor: "white", maxWidth: "420px", width: "100%" }}>
        <img src="https://i.pinimg.com/originals/b0/79/55/b0795500cc9dfde95ce02cf0cf71e1e8.gif" alt="Abrazo digital" className="mx-auto mb-3 rounded-circle" style={{ width: "100px", height: "100px", objectFit: "cover" }} />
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
      </div>
    </div>
  );
}

export default Login;
