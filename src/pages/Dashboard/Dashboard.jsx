import { motion } from "framer-motion";

import Mascot from "../../components/Mascot/Mascot";
import GameCard from "../../components/GameCard/GameCard";

import { GAMES_CATALOG } from "../../utils/gamesCatalog";

import { useAuth } from "../../context/AuthContext";
import { useProgress } from "../../context/ProgressContext";

import "./Dashboard.css";

/**
 * Dashboard
 * Página de inicio tras el login. Saluda al niño por su nombre, muestra
 * a la mascota y presenta todas las tarjetas de juego disponibles.
 */
export default function Dashboard() {
  const { user } = useAuth();
  const { progress } = useProgress();

  return (
    <div className="dashboard">
      <motion.section
        className="dashboard-hero card"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1>¡Hola, {user?.displayName || "amiguito"}! 👋</h1>
          <p>
            ¿Listo para aprender jugando hoy? Elige un juego y empieza a ganar
            medallas.
          </p>
          <div className="dashboard-level">
            <span
              className="badge"
              style={{
                background: "rgba(79,70,229,0.12)",
                color: "var(--color-indigo)",
              }}
            >
              ⭐ Nivel {progress.level}
            </span>
            <span
              className="badge"
              style={{
                background: "rgba(34,197,94,0.12)",
                color: "var(--color-green-dark)",
              }}
            >
              🏆 {progress.totalScore} puntos
            </span>
          </div>
        </div>
        <Mascot mood="feliz" size={120} />
      </motion.section>

      <h2 className="dashboard-subtitle">Elige tu próxima aventura 🎮</h2>

      <div className="dashboard-grid">
        {GAMES_CATALOG.map((game, i) => (
          <GameCard
            key={game.id}
            game={game}
            stats={progress.games[game.id]}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
