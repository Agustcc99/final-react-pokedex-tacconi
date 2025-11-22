import { Container, Button, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function HomeView() {
  return (
    <Container className="py-5 d-flex justify-content-center">
      <Row className="w-100 justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <Card className="shadow-sm p-4 text-center">
            <h1 className="mb-3">Bienvenido/a</h1>
            <p className="text-muted">
              Esta es la aplicación final del Trabajo Practico Integrador de React.
              <br />
              Incluye autenticación, rutas protegidas, filtros y consumo de API real.
            </p>

            <div className="d-flex justify-content-center gap-3 mt-4">
              <Link to="/login">
                <Button variant="primary">Iniciar Sesión</Button>
              </Link>

              <Link to="/dashboard">
                <Button variant="outline-secondary">Ir al Dashboard</Button>
              </Link>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default HomeView;