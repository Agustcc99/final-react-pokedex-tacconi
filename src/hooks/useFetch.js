import { useEffect, useState } from "react";

/**
 * Hook reutilizable para hacer fetch
 * y manejar estados de carga, error y datos
 */

export function useFetch(url) {
  // Estado para guardar los datos que llegan de la API
  const [datos, setDatos] = useState(null);

  // Estado para saber si estamos cargando
  const [cargando, setCargando] = useState(false);

  // Estado para guardar un mensaje de error (si pasa algo mal)
  const [error, setError] = useState(null);

  //estado para forzar una recarga manual
  const [contadorRecarga, setContadorRecarga] = useState(0);

  useEffect(() => {
    // Si no me pasaron una URL, no hago nada
    if (!url) return;

    let efectoActivo = true;

    // Función interna asíncrona que hace el fetch
    async function obtenerDatos() {
      setCargando(true); //antes de hacer el fetch mostramos cargando
      setError(null); //limpiamos error

      try {
        const respuesta = await fetch(url);

        // Si la respuesta no es valida tiramos error
        if (!respuesta.ok) {
          throw new Error("Error al obtener datos del servidor");
        }

        const datosJson = await respuesta.json();

        // Solo actualizamos estado si el efecto sigue activo
        if (efectoActivo) {
          setDatos(datosJson);
        }
      } catch (errorCapturado) { //si hay un error lo capturamos
        if (efectoActivo) {
          setError(errorCapturado.message || "Error al cargar datos");
        }
      } finally {
        if (efectoActivo) {
          setCargando(false);
        }
      }
    }

    // Llamamos a la función que hace el fetch
    obtenerDatos();

    //se ejecuta si el componente que usa este hook se desmonta
    return () => {
      efectoActivo = false;
    };
  }, [url, contadorRecarga]); // Se vuelve a ejecutar si cambia la URL o si llamo a recargar()

  // Función para volver a intentar el fetch cuando queramos
  function recargar() {
    setContadorRecarga((valorAnterior) => valorAnterior + 1);
  }

  // Devolvemos t0dos lo que un componente necesite
  return {
    datos,
    cargando,
    error,
    recargar,
  };
}
