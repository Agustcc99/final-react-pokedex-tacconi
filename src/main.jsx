import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Importamos el CSS de Bootstrap 
import "bootstrap/dist/css/bootstrap.min.css";

// Importamos el proveedor de autenticación
import { AuthProvider } from "./context/AuthProvider.jsx";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
