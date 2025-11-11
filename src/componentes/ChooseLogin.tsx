import { useNavigate } from "react-router-dom";

function ChooseLogin() {
  const navigate = useNavigate(); 

  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#E8F6F5", fontFamily: "'Poppins', sans-serif" }}
    >
      <div className="text-center mb-4">
        <img src="/Logo.svg" alt="logo" style={{ width: 96 }} />
      </div>

      <div className="p-4 rounded shadow-sm bg-white" style={{ width: "100%", maxWidth: 480 }}>
        <h3 className="text-center" style={{ color: "#3A7D7D", fontWeight: 700 }}>
          💙 Bienvenido(a) a Abrazo Digital
        </h3>

        <p className="text-center text-muted">
          Un espacio donde puedes encontrar apoyo, escucha y serenidad. Inicia sesión o regístrate para comenzar
          este viaje emocional 🌸.
        </p>

        <div className="d-grid gap-2 mt-3">
          <button
            className="btn"
            style={{ backgroundColor: "#4DA8A5", color: "#fff", fontWeight: 700 }}
            onClick={() => navigate("/login")}  
          >
            Iniciar sesión 🍃
          </button>

          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate("/registrarse")}  // Redirige al formulario de registro
          >
            Registrarse ✨
          </button>

          <button
            className="btn btn-outline-primary mt-3"
            onClick={() => navigate("/abrazo-digital")}  // Redirige al chat como invitado
          >
            Entrar como invitado
          </button>
        </div>

        <div className="mt-4 text-center">
          <img
            src="https://duffthepsych.com/wp-content/uploads/2023/05/478Breathe500x500c129revised.gif"
            alt="respirar"
            style={{ width: 120, borderRadius: 8 }}
          />
          <p className="mt-2 text-muted" style={{ fontSize: 14 }}>
            Respira con calma. Si te sientes abrumado, prueba un ejercicio de respiración por 2 minutos.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChooseLogin;
