// src/views/LoginView.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";

import { useAuth } from "../hooks/UseAuth";
import { loginServicio } from "../services/authServices";

function LoginView() {
  const [email, setEmail] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setCargando(true);

    try {
      // 1) Pedimos al "backend" que haga el login
      const respuesta = await loginServicio(email, contraseña);
      // respuesta = { token, usuario: { nombre, email } }

      // 2) Guardamos esos datos en el contexto + localStorage
      iniciarSesion(respuesta.token, respuesta.usuario);

      // 3) Redirigimos al Dashboard
      navigate("/dashboard");
    } catch (errorCapturado) {
      setError(errorCapturado.message || "Error al iniciar sesión");
    } finally {
      setCargando(false);
    }
  }

  return (
    <Container className="py-4 d-flex justify-content-center">
      <Card style={{ maxWidth: "400px", width: "100%" }} className="shadow-sm">
        <Card.Body>
          <h1 className="h4 mb-3 text-center">Iniciar sesión</h1>

          <p className="text-muted small text-center mb-4">
            Usuario de prueba: <br />
            <strong>test@test.com</strong> / <strong>123456</strong>
          </p>

          {error && (
            <Alert variant="danger" className="py-2">
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="campoEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Ingresa tu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="campoPassword">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                placeholder="Ingresa tu contraseña"
                value={contraseña}
                onChange={(e) => setContraseña(e.target.value)}
                required
              />
            </Form.Group>

            <div className="d-grid">
              <Button type="submit" variant="primary" disabled={cargando}>
                {cargando ? "Ingresando..." : "Ingresar"}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default LoginView;
