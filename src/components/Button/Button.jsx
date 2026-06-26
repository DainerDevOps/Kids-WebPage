import { motion } from "framer-motion";
import "./Button.css";

/**
 * Button
 * Botón grande y juguetón reutilizable en toda la app (login, dashboard,
 * juegos). Incluye micro-interacción de presión (estilo "botón físico")
 * y variantes de color tomadas de la paleta principal.
 */
export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  icon,
  disabled = false,
  type = "button",
  fullWidth = false,
}) {
  return (
    <motion.button
      type={type}
      className={`btn btn-${variant} btn-${size} ${fullWidth ? "btn-full" : ""}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { y: -3, scale: 1.02 }}
      whileTap={disabled ? {} : { y: 2, scale: 0.97 }}
    >
      {icon && (
        <span className="btn-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </motion.button>
  );
}
