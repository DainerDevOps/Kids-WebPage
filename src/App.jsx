import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProgressProvider } from "./context/ProgressContext";
import AppRoutes from "./routes/AppRoutes";

/**
 * App
 * Punto de entrada de la aplicación: configura el router y los
 * contextos globales (sesión y progreso) que necesitan todas las páginas.
 */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProgressProvider>
          <AppRoutes />
        </ProgressProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
