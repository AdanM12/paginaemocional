
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./componentes/Navbar";
import Login from "./componentes/Login";
import ChooseLogin from "./componentes/ChooseLogin";
import AbrazoDigital from "./componentes/AbrazoDigital";
import Registro from "./componentes/Registro";
import EjerciciosRespiracion from "./recomendaciones/EjerciciosRespiracion";
import ConsejosCalma from "./recomendaciones/ConsejosCalma";
import FrasesMotivacionales from "./recomendaciones/FrasesMotivacionales";
import PsicologosEnLinea from "./contactos/PsicologosEnLinea";
import CentrosDeApoyo from "./contactos/CentrosDeApoyo";
import RecursosGratuitos from "./contactos/RecursosGratuitos";
import RecuperarContrasena from "./componentes/RecuperarContrasena"; 
import VerificarCodigo from "./componentes/VerificarCodigo"; 
import CambiarContrasena from "./componentes/CambiarContrasena"; 
import ConfirmarRegistro from "./componentes/ConfirmarRegistro";

import Acoso from "./types/Acoso";
import Bullying from "./types/Bullying";
import Estres from "./types/Estres";
import Ansiedad from "./types/Ansiedad";
import Depresion from "./types/Depresion";
import Autoestima from "./types/Autoestima";
import Soledad from "./types/Soledad";


import AcosoVerbal from "./types/Acoso/AcosoVerbal";
import AcosoLaboral from "./types/Acoso/AcosoLaboral";
import AcosoSexual from "./types/Acoso/AcosoSexual";
import Ciberacoso from "./types/Acoso/Ciberacoso";


import BullyingVerbal from "./types/Bullying/BullyingVerbal";
import BullyingFisico from "./types/Bullying/BullyingFisico";
import BullyingSocial from "./types/Bullying/BullyingSocial";
import Ciberbullying from "./types/Bullying/Ciberbullying";


import EstresFamiliar from "./types/Estres/EstresFamiliar";
import EstresLaboral from "./types/Estres/EstresLaboral";
import EstresAcademico from "./types/Estres/EstresAcademico";
import EstresEmocional from "./types/Estres/EstresEmocional";


import AnsiedadSocial from "./types/Ansiedad/AnsiedadSocial";
import AnsiedadAcademica from "./types/Ansiedad/AnsiedadAcademica";
import AnsiedadEmocional from "./types/Ansiedad/AnsiedadEmocional";
import AnsiedadGeneralizada from "./types/Ansiedad/AnsiedadGeneralizada";


import DepresionMayor from "./types/Depresion/DepresionMayor";
import DepresionPersistente from "./types/Depresion/DepresionPersistente";
import DepresionPostparto from "./types/Depresion/DepresionPostparto";
import DepresionSituacional from "./types/Depresion/DepresionSituacional";


import AutoestimaAlta from "./types/Autoestima/AutoestimaAlta";
import AutoestimaMedia from "./types/Autoestima/AutoestimaMedia";
import AutoestimaBaja from "./types/Autoestima/AutoestimaBaja";
import AutoestimaSituacional from "./types/Autoestima/AutoestimaSituacional";


import SoledadEmocional from "./types/Soledad/SoledadEmocional";
import SoledadSocial from "./types/Soledad/SoledadSocial";
import SoledadSituacional from "./types/Soledad/SoledadSituacional";
import SoledadExistencial from "./types/Soledad/SoledadExistencial";

function PaginaEmocional() {
  return (
    <Router>
      <NavBar />

      <Routes>
        <Route path="/" element={<ChooseLogin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registrarse" element={<Registro />} />
        <Route path="/confirmar-registro" element={<ConfirmarRegistro />} />
        <Route path="/abrazo-digital" element={<AbrazoDigital />} />

       
        <Route path="/types/acoso" element={<Acoso />} />
        <Route path="/types/bullying" element={<Bullying />} />
        <Route path="/types/estres" element={<Estres />} />
        <Route path="/types/ansiedad" element={<Ansiedad />} />
        <Route path="/types/depresion" element={<Depresion />} />
        <Route path="/types/autoestima" element={<Autoestima />} />
        <Route path="/types/soledad" element={<Soledad />} />

        
        <Route path="/types/acoso/verbal" element={<AcosoVerbal />} />
        <Route path="/types/acoso/laboral" element={<AcosoLaboral />} />
        <Route path="/types/acoso/sexual" element={<AcosoSexual />} />
        <Route path="/types/acoso/ciberacoso" element={<Ciberacoso />} />

        
        <Route path="/types/bullying/verbal" element={<BullyingVerbal />} />
        <Route path="/types/bullying/fisico" element={<BullyingFisico />} />
        <Route path="/types/bullying/social" element={<BullyingSocial />} />
        <Route path="/types/bullying/cibernetico" element={<Ciberbullying />} />

        
        <Route path="/types/estres/familiar" element={<EstresFamiliar />} />
        <Route path="/types/estres/laboral" element={<EstresLaboral />} />
        <Route path="/types/estres/academico" element={<EstresAcademico />} />
        <Route path="/types/estres/emocional" element={<EstresEmocional />} />

       
        <Route path="/types/ansiedad/generalizada" element={<AnsiedadGeneralizada />} />
        <Route path="/types/ansiedad/social" element={<AnsiedadSocial />} />
        <Route path="/types/ansiedad/academica" element={<AnsiedadAcademica />} />
        <Route path="/types/ansiedad/emocional" element={<AnsiedadEmocional />} />

        {/* SUBTEMAS DE DEPRESIÓN */}
        <Route path="/types/depresion/mayor" element={<DepresionMayor />} />
        <Route path="/types/depresion/persistente" element={<DepresionPersistente />} />
        <Route path="/types/depresion/postparto" element={<DepresionPostparto />} />
        <Route path="/types/depresion/situacional" element={<DepresionSituacional />} />

        
        <Route path="/types/autoestima/alta" element={<AutoestimaAlta />} />
        <Route path="/types/autoestima/media" element={<AutoestimaMedia />} />
        <Route path="/types/autoestima/baja" element={<AutoestimaBaja />} />
        <Route path="/types/autoestima/situacional" element={<AutoestimaSituacional />} />

       
        <Route path="/types/soledad/emocional" element={<SoledadEmocional />} />
        <Route path="/types/soledad/social" element={<SoledadSocial />} />
        <Route path="/types/soledad/situacional" element={<SoledadSituacional />} />
        <Route path="/types/soledad/existencial" element={<SoledadExistencial />} />

        <Route path="/recomendaciones/respiracion" element={<EjerciciosRespiracion />} />
        <Route path="/recomendaciones/calma" element={<ConsejosCalma />} />
        <Route path="/recomendaciones/frases" element={<FrasesMotivacionales />} />
        <Route path="/contactos/psicologos" element={<PsicologosEnLinea />} />
        <Route path="/contactos/centros" element={<CentrosDeApoyo />} />
        <Route path="/contactos/recursos" element={<RecursosGratuitos />} />

        <Route path="/" element={<ChooseLogin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/abrazo-digital" element={<AbrazoDigital />} />
        <Route path="/registrarse" element={<Registro />} />

        <Route path="/recuperar-contrasena" element={<RecuperarContrasena />} />
        <Route path="/verificar-codigo" element={<VerificarCodigo />} />
        <Route path="/cambiar-contrasena" element={<CambiarContrasena />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default PaginaEmocional;
