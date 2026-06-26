import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import { MEDAL_INFO } from "../../utils/helpers";
import "./GameCard.css";

/**
 * GameCard
 * Tarjeta individual de un juego mostrada en el Dashboard. Muestra el
 * icono/imagen representativa, nombre, descripción, mejor medalla
 * obtenida y un botón grande para entrar a jugar.
 */
export default function GameCard({ game, stats, index = 0 }) {
  const navigate = useNavigate();
  const medal = stats?.medal ? MEDAL_INFO[stats.medal] : null;

  return (
    <motion.article
      className="game-card"
      style={{ "--accent": game.color }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -8 }}
    >
      <div className="game-card-art">
        <span className="game-card-emoji" aria-hidden="true">
          {game.icon}
        </span>
        {medal && (
          <span
            className="game-card-medal"
            title={`Mejor medalla: ${medal.label}`}
          >
            {medal.emoji}
          </span>
        )}
      </div>
      <div className="game-card-body">
        <h3>{game.name}</h3>
        <p>{game.description}</p>
        {stats?.plays > 0 && (
          <p className="game-card-stat">
            Jugado {stats.plays} {stats.plays === 1 ? "vez" : "veces"} · Mejor
            puntaje {stats.bestScore}
          </p>
        )}
      </div>
      <Button
        variant="primary"
        icon="▶️"
        fullWidth
        onClick={() => navigate(game.path)}
      >
        Jugar
      </Button>
    </motion.article>
  );
}
