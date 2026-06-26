import { motion } from "framer-motion";
import Button from "../../components/Button/Button";
import Mascot from "../../components/Mascot/Mascot";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

const CATEGORY_ICONS = {
  animales: "🐾",
  frutas: "🍎",
  colores: "🎨",
  paises: "🌍",
  deportes: "⚽",
  cuerpo: "🧍",
  naturaleza: "🌿",
  objetos: "🎒",
};

export default function HangmanCategory({ categories = [], onSelect }) {
  return (
    <motion.div
      className="hangman-category"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Mascota con mensaje de bienvenida */}
      <motion.div variants={itemVariants}>
        <Mascot mood="happy" message="¡Elige una categoría para jugar!" />
      </motion.div>

      <motion.h1 className="hangman-category__title" variants={itemVariants}>
        Ahorcado Educativo
      </motion.h1>

      <motion.p className="hangman-category__subtitle" variants={itemVariants}>
        ¿Qué palabras quieres adivinar hoy?
      </motion.p>

      {/* Grid de categorías */}
      <motion.div
        className="hangman-category__grid"
        variants={containerVariants}
      >
        {categories.map((cat) => {
          const icon = CATEGORY_ICONS[cat.id] ?? "📚";
          return (
            <motion.button
              key={cat.id}
              className="hangman-category__card"
              onClick={() => onSelect(cat)}
              variants={itemVariants}
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              aria-label={`Categoría ${cat.label}`}
            >
              <span className="hangman-category__icon">{icon}</span>
              <span className="hangman-category__label">{cat.label}</span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Botón volver */}
      <motion.div variants={itemVariants} style={{ marginTop: "1.5rem" }}>
        <Button variant="ghost" onClick={() => window.history.back()}>
          ← Volver al Dashboard
        </Button>
      </motion.div>
    </motion.div>
  );
}
