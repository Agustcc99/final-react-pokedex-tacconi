// URL base de la API que elijas (PokeAPI)
const URL_BASE = "https://pokeapi.co/api/v2/";

// Obtiene una lista de Pokémon (20)
export async function obtenerListaPokemon(limite = 20) {
  const respuesta = await fetch(`${URL_BASE}pokemon?limit=${limite}`);

  if (!respuesta.ok) {
    throw new Error("Error al obtener la lista de Pokémon");
  }

  const datos = await respuesta.json();
  return datos.results; // solo nombres y URLs
}

// Obtiene datos detallados de un Pokémon
export async function obtenerPokemonPorNombre(nombrePokemon) {
  const respuesta = await fetch(`${URL_BASE}pokemon/${nombrePokemon}`);

  if (!respuesta.ok) {
    throw new Error("Pokémon no encontrado");
  }

  const datos = await respuesta.json();
  return datos;
}
