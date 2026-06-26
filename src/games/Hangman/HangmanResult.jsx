import { motion } from "framer-motion";
import Button from "../../components/Button/Button";
import Mascot from "../../components/Mascot/Mascot";

const MEDALS = {
  gold: { emoji: "🥇", label: "¡Medalla de Oro!", color: "#f59e0b" },
  silver: { emoji: "🥈", label: "¡Medalla de Plata!", color: "#94a3b8" },
  bronze: { emoji: "🥉", label: "¡Medalla de Bronce!", color: "#b45309" },
  none: { emoji: "💪", label: "¡Sigue practicando!", color: "#6366f1" },
};

function getMedal(score, won) {
  if (!won) return "none";
  if (score >= 90) return "gold";
  if (score >= 70) return "silver";
  return "bronze";
}

const containerVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 22,
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

const medalVariants = {
  hidden: { scale: 0, rotate: -30 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 280, damping: 14, delay: 0.3 },
  },
};

export default function HangmanResult({
  won = false,
  word = "",
  score = 0,
  timeUsed = 0,
  wrongCount = 0,
  category = "",
  onPlayAgain,
  onChangeCategory,
  onDashboard,
}) {
  const medalKey = getMedal(score, won);
  const medal = MEDALS[medalKey];

  const minutes = Math.floor(timeUsed / 60);
  const seconds = timeUsed % 60;
  const timeStr = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;

  return (
    <motion.div
      className="hangman-result"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Mascota reactiva */}
      <motion.div variants={itemVariants}>
        <Mascot
          mood={won ? "celebrating" : "thinking"}
          message={
            won
              ? "¡Increíble! ¡Adivinaste la palabra! 🎉"
              : `La palabra era: "${word.toUpperCase()}". ¡Inténtalo de nuevo!`
          }
        />
      </motion.div>

      {/* Medalla */}
      <motion.div className="hangman-result__medal" variants={medalVariants}>
        <span
          className="hangman-result__medal-emoji"
          style={{ filter: `drop-shadow(0 4px 12px ${medal.color}66)` }}
        >
          {medal.emoji}
        </span>
        <p
          className="hangman-result__medal-label"
          style={{ color: medal.color }}
        >
          {medal.label}
        </p>
      </motion.div>

      {/* Título resultado */}
      <motion.h2
        className={`hangman-result__title ${won ? "hangman-result__title--won" : "hangman-result__title--lost"}`}
        variants={itemVariants}
      >
        {won ? "¡Ganaste! 🎊" : "¡Casi lo logras! 😅"}
      </motion.h2>

      {/* Estadísticas */}
      <motion.div className="hangman-result__stats" variants={itemVariants}>
        <div className="hangman-result__stat">
          <span className="hangman-result__stat-icon">⭐</span>
          <span className="hangman-result__stat-value">{score}</span>
          <span className="hangman-result__stat-label">puntos</span>
        </div>
        <div className="hangman-result__stat">
          <span className="hangman-result__stat-icon">⏱️</span>
          <span className="hangman-result__stat-value">{timeStr}</span>
          <span className="hangman-result__stat-label">tiempo</span>
        </div>
        <div className="hangman-result__stat">
          <span className="hangman-result__stat-icon">❌</span>
          <span className="hangman-result__stat-value">{wrongCount}</span>
          <span className="hangman-result__stat-label">errores</span>
        </div>
        {category && (
          <div className="hangman-result__stat">
            <span className="hangman-result__stat-icon">📚</span>
            <span className="hangman-result__stat-value hangman-result__stat-value--sm">
              {category}
            </span>
            <span className="hangman-result__stat-label">categoría</span>
          </div>
        )}
      </motion.div>

      {/* Botones de acción */}
      <motion.div className="hangman-result__actions" variants={itemVariants}>
        <Button onClick={onPlayAgain} fullWidth>
          🔄 Jugar de nuevo
        </Button>
        <Button onClick={onChangeCategory} variant="secondary" fullWidth>
          🗂️ Cambiar categoría
        </Button>
        <Button onClick={onDashboard} variant="ghost" fullWidth>
          🏠 Ir al Dashboard
        </Button>
      </motion.div>
    </motion.div>
  );
}
