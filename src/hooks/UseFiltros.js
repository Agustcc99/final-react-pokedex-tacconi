import { useState, useMemo } from "react"; 

// textoBusqueda (nombre)
// tipoSeleccionado (tipo / categoría)
// pesoMin / pesoMax (rango de peso)

export function useFiltros(listaBase) {

  // Texto que escribe el usuario
  const [textoBusqueda, setTextoBusqueda] = useState("");

  // Tipo seleccionado
  const [tipoSeleccionado, setTipoSeleccionado] = useState("");

  // Rango de peso
  const [pesoMin, setPesoMin] = useState("");
  const [pesoMax, setPesoMax] = useState("");


  // Calcular la lista filtrada cuando cambie
  // la lista original o el texto de búsqueda
  const listaFiltrada = useMemo(() => {
    if (!listaBase) return [];

    let resultado = listaBase;

    // --- Filtro por nombre ---
    const textoNormalizado = textoBusqueda.trim().toLowerCase();

    // Si hay texto, filtramos por nombre
    if (textoNormalizado) {
      resultado = resultado.filter((item) =>
        item.name.toLowerCase().includes(textoNormalizado)
      );
    }

    // --- Filtro por tipo / categoría ---
    if (tipoSeleccionado) {
      resultado = resultado.filter((item) => {
        const tipos = item.types || item.tipo || item.tipos || [];

        if (Array.isArray(tipos)) {
          return tipos.some(
            (t) => t.toLowerCase() === tipoSeleccionado.toLowerCase()
          );
        }

        if (typeof tipos === "string") {
          return tipos.toLowerCase() === tipoSeleccionado.toLowerCase();
        }

        return true;
      });
    }

    // --- Filtro por rango de peso ---
    //Si pesa 13kg, va seguir apareciendo hasta 130kg
    //si pesa 21kg, va seguir apareciendo hasta 210kg

    if (pesoMin !== "" || pesoMax !== "") {
      const min = pesoMin !== "" ? Number(pesoMin) : null;
      const max = pesoMax !== "" ? Number(pesoMax) : null;

      resultado = resultado.filter((item) => {
        const pesoNum = Number(item.weight);

        // Si no es un número, no lo descartamos
        if (Number.isNaN(pesoNum)) return true;

        if (min !== null && pesoNum < min) return false;
        if (max !== null && pesoNum > max) return false;

        return true;
      });
    }

    return resultado;
  }, [listaBase, textoBusqueda, tipoSeleccionado, pesoMin, pesoMax]);


  // Limpia los filtros
  function limpiarFiltros() {
    setTextoBusqueda("");
    setTipoSeleccionado("");
    setPesoMin("");
    setPesoMax("");
  }

  return {
    // estado
    textoBusqueda,
    tipoSeleccionado,
    pesoMin,
    pesoMax,

    // setters
    setTextoBusqueda,
    setTipoSeleccionado,
    setPesoMin,
    setPesoMax,
    limpiarFiltros,

    // resultado
    listaFiltrada,
  };
}
