// src/components/TarjetaPokemon.jsx
import Card from "react-bootstrap/Card";
import { useFetch } from "../hooks/useFetch";

function TarjetaPokemon({ numero, nombre, urlPokemon }) {
  // Pedimos los datos COMPLETOS de este pokémon
  const { datos: datosPokemon, cargando, error } = useFetch(urlPokemon);

  // Mientras carga cada tarjeta
  if (cargando && !datosPokemon) {
    return (
      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <Card.Title>
            {numero}. {formatearNombre(nombre)}
          </Card.Title>
          <p>Cargando datos...</p>
        </Card.Body>
      </Card>
    );
  }

  // Si hubo error para este pokémon
  if (error) {
    return (
      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <Card.Title>
            {numero}. {formatearNombre(nombre)}
          </Card.Title>
          <p>Error al cargar datos.</p>
        </Card.Body>
      </Card>
    );
  }

  // Si todavía no hay datos, no mostramos nada
  if (!datosPokemon) return null;

  // Construimos la URL de la imagen a partir de la URL del Pokémon
  const partesUrl = urlPokemon.split("/");
  const idPokemon = partesUrl[partesUrl.length - 2];

  const urlImagenOficial = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${idPokemon}.png`;

  // Datos de altura y peso
  const alturaEnMetros = datosPokemon.height / 10; // viene en decímetros
  const pesoEnKilos = datosPokemon.weight / 10; // viene en hectogramos

  // Tipos (puede tener 1 o 2)
  const tipos = datosPokemon.types
    .map((itemTipo) => itemTipo.type.name)
    .join(", ");

  return (
    <Card className="h-100 shadow-sm text-center">
      <Card.Body>
        <Card.Title>
          {numero}. {formatearNombre(nombre)}
        </Card.Title>

        {/* Imagen del Pokémon */}
        <div style={{ textAlign: "center", marginBottom: "0.5rem" }}>
          <img
            src={urlImagenOficial}
            alt={nombre}
            style={{ maxHeight: "140px", objectFit: "contain" }}
          />
        </div>

        <Card.Text className="text-muted small">
          <strong>Tipos:</strong> {tipos} <br />
          <strong>Altura:</strong> {alturaEnMetros} m <br />
          <strong>Peso:</strong> {pesoEnKilos} kg <br />
          <strong>URL de la API:</strong>{" "}
          <a href={urlPokemon} target="_blank" rel="noreferrer">
            {urlPokemon}
          </a>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

// Función auxiliar para dejar el nombre capitalizado
function formatearNombre(nombre) {
  if (!nombre) return "";
  return nombre.charAt(0).toUpperCase() + nombre.slice(1);
}

export default TarjetaPokemon;
