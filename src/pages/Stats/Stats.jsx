import { motion } from "framer-motion";
import { useState } from "react";
import { GAMES_CATALOG } from "../../utils/gamesCatalog";
import { useProgress } from "../../context/ProgressContext";
import { MEDAL_INFO, formatTime } from "../../utils/helpers.js";
import Button from "../../components/Button/Button";
import Mascot from "../../components/Mascot/Mascot";
import "./Stats.css";

/**
 * Stats
 * Muestra el sistema de progreso completo guardado en localStorage:
 * juegos completados, mejores puntajes, tiempo jugado y nivel, además
 * del detalle de medallas obtenidas por juego.
 */
export default function Stats() {
  const { progress, resetProgress } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const totalPlays = GAMES_CATALOG.reduce(
    (acc, g) => acc + (progress.games[g.id]?.plays || 0),
    0,
  );
  const totalCompleted = GAMES_CATALOG.reduce(
    (acc, g) => acc + (progress.games[g.id]?.completed || 0),
    0,
  );
  const medalsCount = GAMES_CATALOG.reduce(
    (acc, g) => (progress.games[g.id]?.medal ? acc + 1 : acc),
    0,
  );

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetProgress();
    setConfirmReset(false);
  };

  return (
    <div className="stats-page">
      <div className="stats-header card">
        <div>
          <h1>Tus Estadísticas 📊</h1>
          <p>Aquí puedes ver todo lo que has aprendido jugando.</p>
        </div>
        <Mascot mood="pensando" size={100} />
      </div>

      <div className="stats-summary">
        <SummaryCard
          icon="⭐"
          label="Nivel actual"
          value={progress.level}
          color="var(--color-indigo)"
        />
        <SummaryCard
          icon="🏆"
          label="Puntos totales"
          value={progress.totalScore}
          color="var(--color-amber)"
        />
        <SummaryCard
          icon="🎮"
          label="Partidas jugadas"
          value={totalPlays}
          color="var(--color-cyan)"
        />
        <SummaryCard
          icon="✅"
          label="Juegos completados"
          value={totalCompleted}
          color="var(--color-green)"
        />
        <SummaryCard
          icon="🥇"
          label="Medallas ganadas"
          value={medalsCount}
          color="var(--color-pink)"
        />
        <SummaryCard
          icon="⏱️"
          label="Tiempo jugado"
          value={formatTime(progress.totalTimePlayed)}
          color="var(--color-indigo)"
        />
      </div>

      <h2 className="stats-subtitle">Detalle por juego</h2>
      <div className="stats-table card">
        <div className="stats-row stats-row-head">
          <span>Juego</span>
          <span>Partidas</span>
          <span>Mejor puntaje</span>
          <span>Tiempo</span>
          <span>Medalla</span>
        </div>
        {GAMES_CATALOG.map((game, i) => {
          const s = progress.games[game.id] || {};
          const medal = s.medal ? MEDAL_INFO[s.medal] : null;
          return (
            <motion.div
              key={game.id}
              className="stats-row"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <span className="stats-game-name">
                {game.icon} {game.shortName}
              </span>
              <span>{s.plays || 0}</span>
              <span>{s.bestScore || 0} pts</span>
              <span>{formatTime(s.timePlayed || 0)}</span>
              <span>{medal ? `${medal.emoji} ${medal.label}` : "—"}</span>
            </motion.div>
          );
        })}
      </div>

      <div className="stats-reset">
        <Button
          variant={confirmReset ? "danger" : "ghost"}
          onClick={handleReset}
        >
          {confirmReset
            ? "¿Seguro? Toca para borrar todo"
            : "Reiniciar progreso"}
        </Button>
      </div>
    </div>
  );
}

function SummaryCard({ icon, label, value, color }) {
  return (
    <div className="summary-card" style={{ "--accent": color }}>
      <span className="summary-icon">{icon}</span>
      <div>
        <p className="summary-value">{value}</p>
        <p className="summary-label">{label}</p>
      </div>
    </div>
  );
}
