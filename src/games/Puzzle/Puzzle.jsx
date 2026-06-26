import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import "./Puzzle.css";

export default function Puzzle() {
  const navigate = useNavigate();

  return (
    <div className="game-page">
      <div className="game-card card">
        <h1>Puzzle</h1>
        <p>Próximamente</p>
        <Button onClick={() => navigate("/dashboard")} fullWidth>
          Volver al Dashboard
        </Button>
      </div>
    </div>
  );
}
