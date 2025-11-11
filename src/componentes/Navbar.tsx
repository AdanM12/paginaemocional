import { useEffect, useState } from "react";

function NavBar() {
  const hidePaths = ["/login", "/", "/chooselogin"];
  const showNavBar = !hidePaths.includes(location.pathname.toLowerCase());

  const [time, setTime] = useState(
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );

  const [tema, setTema] = useState("");
  const [recomendacion, setRecomendacion] = useState("");
  const [contacto, setContacto] = useState("");
  const [usuario, setUsuario] = useState("Usuario"); 
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const infoSeleccionada = { tema, recomendacion, contacto };
    localStorage.setItem("infoSeleccionada", JSON.stringify(infoSeleccionada));
  }, [tema, recomendacion, contacto]);

  
  useEffect(() => {
    const usuarioRegistrado = localStorage.getItem("usuarioRegistrado"); 
    if (usuarioRegistrado) {
      setUsuario(usuarioRegistrado); 
    }
  }, []);

  if (!showNavBar) return null;

  return (
    <div
      className="d-flex justify-content-around align-items-center py-2 shadow-sm"
      style={{ backgroundColor: "#F3FAF9" }}
    >
      <div style={{ fontWeight: 700, color: "#2E3A3A" }}>{usuario}</div>
      <select
        className="form-select w-auto"
        aria-label="tema"
        onChange={(e) => setTema(e.target.value)}
      >
        <option value="">Selecciona un tema...</option>
        <option value="acoso">Acoso</option>
        <option value="bullying">Bullying</option>
        <option value="estres">Estrés</option>
        <option value="ansiedad">Ansiedad</option>
        <option value="depresion">Depresión</option>
        <option value="autoestima">Autoestima baja</option>
        <option value="soledad">Soledad</option>
      </select>

      <select
        className="form-select w-auto"
        aria-label="recomendaciones"
        onChange={(e) => setRecomendacion(e.target.value)}
      >
        <option value="">Recomendaciones</option>
        <option value="respiracion">Ejercicios de respiración</option>
        <option value="calma">Consejos de calma</option>
        <option value="frases">Frases motivacionales</option>
      </select>

      <select
        className="form-select w-auto"
        aria-label="contacto"
        onChange={(e) => setContacto(e.target.value)}
      >
        <option value="">Contacto de ayuda</option>
        <option value="psicologos">Psicólogos en línea</option>
        <option value="centros">Centros de apoyo</option>
        <option value="recursos">Recursos gratuitos</option>
      </select>

      <div style={{ fontWeight: 600 }}>{time}</div>
    </div>
  );
}

export default NavBar;
