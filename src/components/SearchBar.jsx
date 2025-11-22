import { Form, InputGroup, Button } from "react-bootstrap";

// Recibe:
// - valor: el texto que se está buscando
// - onChange: función que se llama cuando el usuario escribe
// - onClear: función para limpiar el texto

function SearchBar({ valor, onChange, onClear }) {

  // Cuando cambia el input, avisamos al padre el nuevo valor
  function handleChange(e) {
    onChange(e.target.value);
  }

  // Evito que el formulario recargue la página si se aprieta Enter
  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <Form onSubmit={handleSubmit} className="mb-3">
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Buscar por nombre..."
          value={valor}
          onChange={handleChange}
        />

        {/* Botón para limpiar el texto, solo se muestra si hay algo escrito */}
        {valor && (
          <Button variant="outline-secondary" onClick={onClear}>
            Limpiar
          </Button>
        )}
      </InputGroup>
    </Form>
  );
}

export default SearchBar;
