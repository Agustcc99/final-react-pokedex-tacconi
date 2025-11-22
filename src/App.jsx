import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Vistas
import HomeView from "./views/HomeView.jsx";
import LoginView from "./views/LoginView.jsx";
import DashboardView from "./views/DashboardView.jsx";

// Componente para proteger rutas
import RutaProtegida from "./components/RutaProtegida.jsx";



function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link to="/">Inicio</Link>
          <Link to="/login">Login</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>
      </header>

      <main style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/login" element={<LoginView />} />
          <Route
            path="/dashboard"
            element={
              <RutaProtegida>
                <DashboardView />
              </RutaProtegida>
              
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;