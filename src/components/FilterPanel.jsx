import { Form, Row, Col, Button } from "react-bootstrap";

/*
  Props que recibe:
  - tipoSeleccionado
  - onTipoChange(valor)
  - pesoMin
  - pesoMax
  - onPesoMinChange(valor)
  - onPesoMaxChange(valor)
  - onClear()  -> para limpiar todos los filtros
*/

function FilterPanel({
  tipoSeleccionado,
  onTipoChange,
  pesoMin,
  pesoMax,
  onPesoMinChange,
  onPesoMaxChange,
  onClear,
}) {
  function handleSubmit(e) {
    // Evitamos que el formulario recargue la página
    e.preventDefault();
  }

  return (
    <Form onSubmit={handleSubmit} className="mb-3">
      <Row className="g-2">
        {/* Select de tipo / categoría */}
        <Col xs={12} md={4}>
          <Form.Group controlId="filtroTipo">
            <Form.Label>Tipo / categoría</Form.Label>
            <Form.Select
              value={tipoSeleccionado}
              onChange={(e) => onTipoChange(e.target.value)}
            >
              <option value="">Todos</option>
              
              <option value="fire">Fire</option>
              <option value="water">Water</option>
              <option value="grass">Grass</option>
              <option value="electric">Electric</option>
              <option value="normal">Normal</option>
            </Form.Select>
          </Form.Group>
        </Col>

        {/* Rango de peso */}
        <Col xs={6} md={3}>
          <Form.Group controlId="pesoMin">
            <Form.Label>Peso mínimo</Form.Label>
            <Form.Control
              type="number"
              min="0"
              value={pesoMin}
              onChange={(e) => onPesoMinChange(e.target.value)}
              placeholder="Ej: 10"
            />
          </Form.Group>
        </Col>

        <Col xs={6} md={3}>
          <Form.Group controlId="pesoMax">
            <Form.Label>Peso máximo</Form.Label>
            <Form.Control
              type="number"
              min="0"
              value={pesoMax}
              onChange={(e) => onPesoMaxChange(e.target.value)}
              placeholder="Ej: 200"
            />
          </Form.Group>
        </Col>

        {/* Botón limpiar filtros */}
        <Col xs={12} md={2} className="d-flex align-items-end">
          <Button variant="outline-secondary" className="w-100" onClick={onClear}>
            Limpiar filtros
          </Button>
        </Col>
      </Row>
    </Form>
  );
}

export default FilterPanel;
