import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { useUserData } from "./UserStore";

function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const hidePaths = ["/login", "/registrarse", "/chooselogin", "/verificarcodigo", "/cambiarcontrasena", "/recuperarcontrasena", "/", "/recuperar-contrasena", "/verificar-codigo", "/cambiar-contrasena", "/confirmar-registro"];
  const showNavBar = !hidePaths.includes(location.pathname.toLowerCase());
  const {setEmail, setName, name} = useUserData();

  const [time, setTime] = useState(
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );

  const [tema, setTema] = useState("");
  const [recomendacion, setRecomendacion] = useState("");
  const [contacto, setContacto] = useState("");

  
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  
  useEffect(() => {
    try {
      const info = { tema, recomendacion, contacto };
      localStorage.setItem("infoSeleccionada", JSON.stringify(info));
    } catch (err) {
      console.error("Error guardando infoSeleccionada:", err);
    }
  }, [tema, recomendacion, contacto]);

  const handleTemaChange = (value: string) => {
    setTema(value);
    if (!value) return;

    const routesMap: Record<string, string> = {
      acoso: "/types/acoso",
      bullying: "/types/bullying",
      estres: "/types/estres",
      ansiedad: "/types/ansiedad",
      depresion: "/types/depresion",
      autoestima: "/types/autoestima",
      soledad: "/types/soledad",
    };

    const target = routesMap[value];
    if (target) navigate(target);
  };


  const handleRecomendacionChange = (value: string) => {
    setRecomendacion(value);
    if (!value) return;

    const recomendacionesMap: Record<string, string> = {
      respiracion: "/recomendaciones/respiracion",
      calma: "/recomendaciones/calma",
      frases: "/recomendaciones/frases",
    };

    const target = recomendacionesMap[value];
    if (target) navigate(target);
  };

  const handleContactoChange = (value: string) => {
    setContacto(value);
    if (!value) return;

    const contactosMap: Record<string, string> = {
      psicologos: "/contactos/psicologos",
      centros: "/contactos/centros",
      recursos: "/contactos/recursos",
    };

    const target = contactosMap[value];
    if (target) navigate(target);
  };

  
  const handleLogout = () => {
    localStorage.removeItem("usuarioRegistrado"); 
    localStorage.removeItem("infoSeleccionada"); 
    setEmail(null); 
    setName(null); 
    navigate("/login"); 
  };

 
  const handleHomeClick = () => {
    navigate("/abrazo-digital");
  };

  if (!showNavBar) return null;

  return (
    <div
      className="d-flex justify-content-around align-items-center py-2 shadow-sm"
      style={{ backgroundColor: "#F3FAF9" }}
    >
     
      <div
        onClick={handleHomeClick} 
        style={{
          fontWeight: 700,
          color: "#2E3A3A",
          cursor: "pointer", 
        }}
      >
        <FaHome style={{ marginRight: "8px" }} /> 
      </div>

      
      <div style={{ fontWeight: 700, color: "#2E3A3A" }}>{name}</div>

      <select
        className="form-select w-auto"
        aria-label="tema"
        value={tema}
        onChange={(e) => handleTemaChange(e.target.value)}
      >
        <option value="/">Selecciona un tema...</option>
        <option value="acoso">Acoso</option>
        <option value="bullying">Bullying</option>
        <option value="estres">Estrés</option>
        <option value="ansiedad">Ansiedad</option>
        <option value="depresion">Depresión</option>
        <option value="autoestima">Autoestima</option>
        <option value="soledad">Soledad</option>
      </select>

      <select
        className="form-select w-auto"
        aria-label="recomendaciones"
        value={recomendacion}
        onChange={(e) => handleRecomendacionChange(e.target.value)}
      >
        <option value="">Recomendaciones</option>
        <option value="respiracion">Ejercicios de respiración</option>
        <option value="calma">Consejos de calma</option>
        <option value="frases">Frases motivacionales</option>
      </select>

      <select
        className="form-select w-auto"
        aria-label="contacto"
        value={contacto}
        onChange={(e) => handleContactoChange(e.target.value)}
      >
        <option value="">Contacto de ayuda</option>
        <option value="psicologos">Psicólogos en línea</option>
        <option value="centros">Centros de apoyo</option>
        <option value="recursos">Recursos gratuitos</option>
      </select>

      <div style={{ fontWeight: 600 }}>{time}</div>

      {/* Botón de Cerrar sesión */}
      <button
        onClick={handleLogout}
        className="btn btn-danger ml-3"
        style={{ fontWeight: 600 }}
      >
        Cerrar sesión
      </button>
    </div>
  );
}

export default NavBar;
