import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/UseAuth";

function RutaProtegida({ children }) {
  const { estaAutenticado, cargandoSesion } = useAuth(); //Esta logueado?

  if (cargandoSesion) {
    return <p>Cargando sesión...</p>;
  }

  if (!estaAutenticado) {
    // Si no está autenticado, lo mandamos al login
    return <Navigate to="/login" replace />;
  }

  // Si está autenticado, renderizamos el contenido protegido
  return children;
}

export default RutaProtegida;