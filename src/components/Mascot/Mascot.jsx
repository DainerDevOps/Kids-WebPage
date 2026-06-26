import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import "./Mascot.css";

/**
 * Mascot ("Pixi")
 * Estrella amigable que acompaña al niño en toda la app: saluda en el
 * login, da la bienvenida en el Dashboard y celebra o consuela según el
 * resultado de cada juego. Es el elemento "firma" del diseño: la misma
 * mascota reaparece con distintas expresiones para dar continuidad.
 *
 * mood: 'feliz' | 'celebrando' | 'pensando' | 'triste'
 */
export default function Mascot({
  mood = "feliz",
  size = 140,
  floating = true,
  message,
}) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 160);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const eyeHeight = blink ? 1 : 9;
  const mouths = {
    feliz: "M 70 108 Q 100 130 130 108",
    celebrando: "M 65 105 Q 100 140 135 105 Q 100 122 65 105",
    pensando: "M 78 112 Q 100 108 122 112",
    triste: "M 70 118 Q 100 98 130 118",
  };

  const bodyAnim = floating
    ? {
        y: [0, -10, 0],
        rotate: mood === "celebrando" ? [-4, 4, -4] : [0, 0, 0],
      }
    : {};

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      <motion.svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        animate={bodyAnim}
        transition={{
          duration: mood === "celebrando" ? 0.6 : 2.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        role="img"
        aria-label={`Mascota Pixi, ${mood}`}
      >
        {/* Cuerpo: estrella redondeada */}
        <motion.path
          d="M100 10 C140 10 150 40 150 55 C175 55 190 75 185 100 C190 125 175 150 150 150 C150 165 140 190 100 190 C60 190 50 165 50 150 C25 150 10 125 15 100 C10 75 25 55 50 55 C50 40 60 10 100 10 Z"
          fill="#4F46E5"
        />
        {/* Mejillas */}
        <circle cx="62" cy="100" r="10" fill="#EC4899" opacity="0.55" />
        <circle cx="138" cy="100" r="10" fill="#EC4899" opacity="0.55" />
        {/* Ojos */}
        <rect
          x="72"
          y={95 - eyeHeight / 2}
          width="12"
          height={eyeHeight}
          rx="6"
          fill="#241F49"
        />
        <rect
          x="116"
          y={95 - eyeHeight / 2}
          width="12"
          height={eyeHeight}
          rx="6"
          fill="#241F49"
        />
        {/* Boca */}
        <path
          d={mouths[mood] || mouths.feliz}
          stroke="#241F49"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Brillo */}
        <circle cx="65" cy="50" r="8" fill="#FFFFFF" opacity="0.35" />
        {mood === "triste" && (
          <motion.circle
            cx="78"
            cy="108"
            r="4"
            fill="#06B6D4"
            animate={{ y: [0, 14], opacity: [1, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
        )}
      </motion.svg>
      {message && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mascot-bubble"
        >
          {message}
        </motion.div>
      )}
    </div>
  );
}
