import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Registro() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!nombre || !correo || !password) {
      alert("Por favor, completa todos los campos.");
    } else {
      try {
       
        const response = await axios.post('http://localhost:5000/register', { nombre, correo, password });

        if (response.data.message === 'Usuario registrado correctamente') {
          alert("Registro exitoso");
          navigate("/");  
        }
      } catch (error) {
        console.error("Error registrando el usuario", error);
        alert("Hubo un error al registrar al usuario");
      }
    }
  };

  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100" style={{ backgroundColor: "#E8F6F5", fontFamily: "'Poppins', sans-serif" }}>
      <div className="text-center mb-4">
        <img src="https://duffthepsych.com/wp-content/uploads/2023/05/478Breathe500x500c129revised.gif" alt="relajación" style={{ width: 120, borderRadius: 8 }} />
      </div>
      <div className="p-4 rounded shadow-sm bg-white" style={{ width: "100%", maxWidth: 480 }}>
        <h3 className="text-center" style={{ color: "#3A7D7D", fontWeight: 700 }}>Registro</h3>
        <p className="text-center text-muted">Completa el siguiente formulario para crear tu cuenta.</p>

        <div className="text-start mb-3">
          <label className="form-label">Nombre completo</label>
          <input type="text" className="form-control" placeholder="Tu nombre completo" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </div>
        <div className="text-start mb-3">
          <label className="form-label">Correo electrónico</label>
          <input type="email" className="form-control" placeholder="ejemplo@gmail.com" value={correo} onChange={(e) => setCorreo(e.target.value)} />
        </div>
        <div className="text-start mb-4">
          <label className="form-label">Contraseña</label>
          <input type="password" className="form-control" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="d-flex flex-column">
          <button className="btn btn-success mb-3" onClick={handleRegister} style={{ borderRadius: "25px", backgroundColor: "#7ed6c8", border: "none", fontWeight: "600" }}>Registrarse</button>
          <button className="btn btn-outline-primary" onClick={() => navigate("/")} style={{ borderRadius: "25px", fontWeight: "600" }}>Volver a la página principal</button>
        </div>
        <p className="mt-4 text-muted" style={{ fontSize: "0.9rem" }}>Recuerda: pedir ayuda también es una forma de valentía 💛</p>
      </div>
    </div>
  );
}

export default Registro;
