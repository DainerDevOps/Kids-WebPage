import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import "./WordSearch.css";

export default function WordSearch() {
  const navigate = useNavigate();

  return (
    <div className="game-page">
      <div className="game-card card">
        <h1>Sopa de Letras</h1>
        <p>Próximamente</p>
        <Button onClick={() => navigate("/dashboard")} fullWidth>
          Volver al Dashboard
        </Button>
      </div>
    </div>
  );
}
