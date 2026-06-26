import { useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import "./Memory.css";

export default function Memory() {
  const navigate = useNavigate();

  return (
    <div className="game-page">
      <div className="game-card card">
        <h1>Memoria</h1>
        <p>Próximamente</p>
        <Button onClick={() => navigate("/dashboard")} fullWidth>
          Volver al Dashboard
        </Button>
      </div>
    </div>
  );
}
