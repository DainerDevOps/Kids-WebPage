import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import Button from "../Button/Button";
import Mascot from "../Mascot/Mascot";
import { MEDAL_INFO } from "../../utils/helpers";
import "./RewardModal.css";

const CONFETTI_COLORS = ["#4F46E5", "#22C55E", "#F59E0B", "#EC4899", "#06B6D4"];

function ConfettiPiece({ i }) {
  const left = useMemo(() => Math.random() * 100, []);
  const delay = useMemo(() => Math.random() * 0.6, []);
  const duration = useMemo(() => 1.6 + Math.random() * 1.2, []);
  const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
  const rotateEnd = useMemo(() => 360 * (Math.random() > 0.5 ? 1 : -1) * 2, []);

  return (
    <motion.span
      className="confetti-piece"
      style={{ left: `${left}%`, background: color }}
      initial={{ y: -20, opacity: 1, rotate: 0 }}
      animate={{ y: 420, opacity: 0, rotate: rotateEnd }}
      transition={{ duration, delay, ease: "easeIn" }}
    />
  );
}

/**
 * RewardModal
 * Aparece cuando el niño completa un juego con suficiente puntaje para
 * ganar una medalla (bronce/plata/oro). Incluye animación de confeti y
 * a la mascota celebrando junto al niño.
 */
export default function RewardModal({ reward, gameName, onClose }) {
  if (!reward) return null;
  const medal = MEDAL_INFO[reward.medal];

  return (
    <AnimatePresence>
      <motion.div
        className="reward-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label="Recompensa obtenida"
      >
        <div className="confetti-layer" aria-hidden="true">
          {Array.from({ length: 36 }).map((_, i) => (
            <ConfettiPiece key={i} i={i} />
          ))}
        </div>
        <motion.div
          className="reward-card"
          initial={{ scale: 0.6, y: 40, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <Mascot mood="celebrando" size={110} message={null} />
          <motion.div
            className="reward-medal"
            initial={{ rotate: -20, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            {medal.emoji}
          </motion.div>
          <h2>¡Excelente, lo lograste! 🎉</h2>
          <p>
            Ganaste una medalla de{" "}
            <strong style={{ color: medal.color }}>{medal.label}</strong> en{" "}
            {gameName}.
          </p>
          {reward.leveledUp && (
            <p className="reward-levelup">✨ ¡Subiste de nivel! ✨</p>
          )}
          <Button variant="green" size="lg" onClick={onClose}>
            ¡Genial!
          </Button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
