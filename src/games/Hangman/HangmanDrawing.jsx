import { motion } from "framer-motion";

// Cada parte del cuerpo aparece en orden según los errores cometidos
// maxErrors = 6: horca, cabeza, cuerpo, brazo izq, brazo der, pierna izq, pierna der
// El índice 0 = estructura de la horca (siempre visible)

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeInOut" },
  },
};

const popIn = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 18 },
  },
};

// Cada parte: { tipo, componente }
// tipo "path" usa draw, tipo "circle" usa popIn
const PARTS = [
  // 1er error — cabeza
  {
    type: "circle",
    props: { cx: 130, cy: 55, r: 22 },
  },
  // 2do error — cuerpo
  {
    type: "path",
    props: { d: "M130 77 L130 145" },
  },
  // 3er error — brazo izquierdo
  {
    type: "path",
    props: { d: "M130 95 L95 125" },
  },
  // 4to error — brazo derecho
  {
    type: "path",
    props: { d: "M130 95 L165 125" },
  },
  // 5to error — pierna izquierda
  {
    type: "path",
    props: { d: "M130 145 L100 185" },
  },
  // 6to error — pierna derecha
  {
    type: "path",
    props: { d: "M130 145 L160 185" },
  },
];

export default function HangmanDrawing({ wrongCount = 0 }) {
  return (
    <svg
      viewBox="0 0 220 220"
      width="100%"
      height="100%"
      aria-label={`Muñeco ahorcado: ${wrongCount} errores`}
      style={{ maxWidth: 220, display: "block", margin: "0 auto" }}
    >
      {/* ── Estructura de la horca (siempre visible) ── */}
      <g
        stroke="var(--color-gray-dark, #475569)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      >
        {/* Base */}
        <line x1="20" y1="210" x2="180" y2="210" />
        {/* Poste vertical */}
        <line x1="60" y1="210" x2="60" y2="15" />
        {/* Viga horizontal */}
        <line x1="60" y1="15" x2="130" y2="15" />
        {/* Cuerda */}
        <line x1="130" y1="15" x2="130" y2="33" />
      </g>

      {/* ── Partes del cuerpo (aparecen según wrongCount) ── */}
      {PARTS.map((part, index) => {
        const isVisible = index < wrongCount;

        if (part.type === "circle") {
          return (
            <motion.circle
              key={index}
              {...part.props}
              fill="none"
              stroke={
                wrongCount === 6
                  ? "var(--color-error, #ef4444)"
                  : "var(--color-gray-dark, #475569)"
              }
              strokeWidth="4"
              variants={popIn}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
            />
          );
        }

        return (
          <motion.path
            key={index}
            {...part.props}
            fill="none"
            stroke={
              wrongCount === 6
                ? "var(--color-error, #ef4444)"
                : "var(--color-gray-dark, #475569)"
            }
            strokeWidth="4"
            strokeLinecap="round"
            variants={draw}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
          />
        );
      })}

      {/* ── Cara triste cuando pierde ── */}
      {wrongCount === 6 && (
        <motion.g
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          {/* Ojos X */}
          <line
            x1="122"
            y1="49"
            x2="127"
            y2="54"
            stroke="var(--color-error, #ef4444)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="127"
            y1="49"
            x2="122"
            y2="54"
            stroke="var(--color-error, #ef4444)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="133"
            y1="49"
            x2="138"
            y2="54"
            stroke="var(--color-error, #ef4444)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="138"
            y1="49"
            x2="133"
            y2="54"
            stroke="var(--color-error, #ef4444)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Boca triste */}
          <path
            d="M121 65 Q130 60 139 65"
            fill="none"
            stroke="var(--color-error, #ef4444)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </motion.g>
      )}

      {/* ── Cara feliz cuando gana (wrongCount < 6 y se pasa via prop won) ── */}
    </svg>
  );
}
