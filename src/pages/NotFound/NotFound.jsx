import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./NotFound.css";

export default function NotFound() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleReturn = () => {
    navigate(isAuthenticated ? "/dashboard" : "/");
  };

  return (
    <div className="notfound-page">
      <div className="notfound-card card">
        <h1>404</h1>
        <p>¡Oops! No encontramos esa página.</p>
        <p>Si quieres, puedes volver al tablero o regresar al inicio.</p>
        <button className="notfound-button" onClick={handleReturn}>
          {isAuthenticated ? "Volver al Dashboard" : "Volver al Login"}
        </button>
      </div>
    </div>
  );
}
