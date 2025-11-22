import { useState } from "react";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {

  //Cargar token desde localStorage SIN usar useEffect
  const [token, setToken] = useState(() => {
    return localStorage.getItem("tokenAuth") || null;
  });

  //Cargar datos de usuario desde localStorage
  const [datosUsuario, setDatosUsuario] = useState(() => {
    try {
      const datos = localStorage.getItem("datosUsuarioAuth");
      return datos ? JSON.parse(datos) : null;
    } catch (error) {
      console.error("Error al parsear datos del usuario:", error);
      return null;
    }
  });
  const cargandoSesion = false;


  //Función de login → guarda en estado + localStorage
  function iniciarSesion(tokenRecibido, datosRecibidos) {
    localStorage.setItem("tokenAuth", tokenRecibido);
    localStorage.setItem("datosUsuarioAuth", JSON.stringify(datosRecibidos));

    setToken(tokenRecibido);
    setDatosUsuario(datosRecibidos);
  }

  //Logout → limpia localStorage y estado
  function cerrarSesion() {
    localStorage.removeItem("tokenAuth");
    localStorage.removeItem("datosUsuarioAuth");

    setToken(null);
    setDatosUsuario(null);
  }

  const valorContexto = {
    token,
    datosUsuario,
    iniciarSesion,
    cerrarSesion,
    estaAutenticado: !!token,
    cargandoSesion, };

  return (
    <AuthContext.Provider value={valorContexto}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthProvider;


//Es el proveedor que llena esa caja con datos y funciones.
/**vive la lógica del sistema de autenticación:
token
datos del usuario
login
logout
*/

