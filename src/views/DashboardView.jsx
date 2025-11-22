import { useState, useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

//Traer datos de la API
import { useFetch } from "../hooks/useFetch";

//Componente tarjeta para cada Pokémon
import TarjetaPokemon from "../components/TarjetaPokemon";

//Hook para obtener cerrarSesion desde el contexto
import { useAuth } from "../hooks/UseAuth";

//Componente Barra de búsqueda
import SearchBar from "../components/SearchBar";

//Hook que maneja toda la lógica de filtrado
import { useFiltros } from "../hooks/UseFiltros";

//Componente panel de filtros
import FilterPanel from "../components/FilterPanel";

// URL base que usamos para traer la primera pag de Pokemons
const urlApiPokemon = "https://pokeapi.co/api/v2/pokemon?limit=20";

function DashboardView() {
  //Traer datos de la API (lista básica con name + url)
  const { datos, cargando, error, recargar } = useFetch(urlApiPokemon);

  // Obtenemos la función de cerrar sesión del contexto
  const { cerrarSesion } = useAuth();

  // Estado para guardar la lista con datos detallados:
  // name, url, weight, types[]
  const [pokemonesDetallados, setPokemonesDetallados] = useState([]);
  const [cargandoDetalles, setCargandoDetalles] = useState(false);
  const [errorDetalles, setErrorDetalles] = useState(null);

  // Cuando llegan los datos básicos (results),
  // pedimos los detalles de cada Pokémon (tipos, peso, etc.)
  useEffect(() => {
    async function cargarDetalles() {
      if (!datos || !datos.results) return;

      setCargandoDetalles(true);
      setErrorDetalles(null);

      try {
        const promesas = datos.results.map(async (poke) => {
          const resp = await fetch(poke.url);
          const data = await resp.json();

          return {
            name: data.name,
            url: poke.url,
            weight: data.weight,                    // peso
            types: data.types.map((t) => t.type.name), // ["grass", "poison", ...]
          };
        });

        const resultado = await Promise.all(promesas);
        setPokemonesDetallados(resultado);
      } catch (e) {
        console.error("Error al cargar detalles de pokémon:", e);
        setErrorDetalles("Error al cargar los detalles de los Pokémon");
      } finally {
        setCargandoDetalles(false);
      }
    }

    cargarDetalles();
  }, [datos]);

  // La API devuelve un objeto con la propiedad results
  // Nosotros transformamos eso en un array con name, url, weight, types
  // Mientras no haya detalles, usamos un array vacío []
  const listaPokemones = pokemonesDetallados || [];

  // Usamos el hook de filtros, le pasamos la lista original

  const {
    textoBusqueda,
    tipoSeleccionado,
    pesoMin,
    pesoMax,
    setTextoBusqueda,
    setTipoSeleccionado,
    setPesoMin,
    setPesoMax,
    limpiarFiltros,
    listaFiltrada,
  } = useFiltros(listaPokemones);

  // A partir de acá recién vienen los returns condicionales

  // Mientras se está cargando la lista base
  if (cargando) {
    return (
      <Container className="py-4">
        <p>Cargando listado de Pokémon...</p>
      </Container>
    );
  }

  // Si hubo un error en la lista base
  if (error) {
    return (
      <Container className="py-4">
        <p>Ocurrió un error: {error}</p>
        <Button variant="primary" onClick={recargar}>
          Volver a intentar
        </Button>
      </Container>
    );
  }

  // Si no hay datos todavia
  if (!datos || !datos.results) {
    return (
      <Container className="py-4">
        <p>No se encontraron datos.</p>
      </Container>
    );
  }

  // Si los detalles todavía se están cargando
  if (cargandoDetalles) {
    return (
      <Container className="py-4">
        <p>Cargando detalles de Pokémon...</p>
      </Container>
    );
  }

  // Si hubo error al traer los detalles
  if (errorDetalles) {
    return (
      <Container className="py-4">
        <p>{errorDetalles}</p>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {/* Título y Botones */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">Listado de Pokémon</h1>

        <div>
          <Button variant="primary" onClick={recargar}>
            Volver a cargar
          </Button>

          <Button variant="secondary" onClick={cerrarSesion}>
            Cerrar sesión
          </Button>
        </div>
      </div>

      {/*Barra de búsqueda*/}
      <SearchBar
        valor={textoBusqueda}
        onChange={setTextoBusqueda}
        onClear={limpiarFiltros}
      />

      {/* Panel de filtros por tipo y peso */}
      <FilterPanel
        tipoSeleccionado={tipoSeleccionado}
        onTipoChange={setTipoSeleccionado}
        pesoMin={pesoMin}
        pesoMax={pesoMax}
        onPesoMinChange={setPesoMin}
        onPesoMaxChange={setPesoMax}
        onClear={limpiarFiltros}
      />

      {/* Grilla de tarjetas */}
      <Row>
        {listaFiltrada.map((pokemon, indice) => (
          <Col
            key={pokemon.name}
            xs={12}
            sm={6}
            md={4}
            lg={3}
            className="mb-4"
          >
            {/* 
              Le pasamos a TarjetaPokemon:
              - número de la lista
              - nombre 
              - URL de la PokeAPI para obtener los datos completos
            */}
            <TarjetaPokemon
              numero={indice + 1}
              nombre={pokemon.name}
              urlPokemon={pokemon.url}
            />
          </Col>
        ))}

        {/* Si despues de filtrar no queda nada, mostramos un mensajito */}
        {listaFiltrada.length === 0 && (
          <p className="mt-3">
            No se encontraron Pokémon que coincidan con los filtros.
          </p>
        )}
      </Row>
    </Container>
  );
}

export default DashboardView;
