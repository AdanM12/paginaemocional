import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./componentes/Login";               // Asegúrate de que la ruta sea correcta
import ChooseLogin from "./componentes/ChooseLogin";   // Asegúrate de que la ruta sea correcta
import AbrazoDigital from "./componentes/AbrazoDigital"; // Asegúrate de que la ruta sea correcta
import Registro from "./componentes/Registro";         // Asegúrate de que la ruta sea correcta

function PaginaEmocional() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ChooseLogin />} />  {/* Ruta para el componente ChooseLogin */}
        <Route path="/login" element={<Login />} />  {/* Ruta para el componente Login */}
        <Route path="/abrazo-digital" element={<AbrazoDigital />} />  {/* Ruta para AbrazoDigital */}
        <Route path="/registrarse" element={<Registro />} />  {/* Ruta para el componente de Registro */}
        <Route path="*" element={<Navigate to="/" replace />} />  {/* Redirige cualquier ruta no definida a la página principal */}
      </Routes>
    </Router>
  );
}

export default PaginaEmocional;
