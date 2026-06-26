import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Mascot from "../../components/Mascot/Mascot";
import Button from "../../components/Button/Button";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

/**
 * Login
 * Pantalla de bienvenida de Aprende Jugando. Valida las credenciales
 * contra authService (sin backend) y guarda la sesión en localStorage.
 * Si las credenciales son incorrectas, muestra una alerta amigable y la
 * mascota cambia su expresión a "triste" para acompañar el mensaje.
 */
export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [mood, setMood] = useState("feliz");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Escribe tu usuario y tu contraseña para entrar 😊");
      setMood("pensando");
      return;
    }

    const ok = login(username, password);
    if (ok) {
      setMood("celebrando");
      setTimeout(() => navigate("/dashboard"), 500);
    } else {
      setError("Ups 😅, intenta nuevamente.");
      setMood("triste");
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  return (
    <div className="login-page gradient-bg">
      <div className="login-blobs" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>

      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0, x: shake ? [0, -10, 10, -8, 8, 0] : 0 }}
        transition={{ duration: shake ? 0.45 : 0.5 }}
      >
        <div className="login-brand">
          <h1>
            Aprende <span className="text-gradient">Jugando</span>
          </h1>
          <p>¡Aprende, juega y gana medallas! ⭐</p>
        </div>

        <Mascot
          mood={mood}
          message={
            mood === "feliz" ? "¡Hola! Ingresa para empezar a jugar 🎉" : null
          }
        />

        <form onSubmit={handleSubmit} className="login-form">
          <label className="login-field">
            <span>Usuario</span>
            <input
              type="text"
              placeholder="Tu usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </label>

          <label className="login-field">
            <span>Contraseña</span>
            <input
              type="password"
              placeholder="Tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>

          <AnimatePresence>
            {error && (
              <motion.p
                className="login-error"
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <Button type="submit" variant="green" size="lg" icon="🚀" fullWidth>
            Entrar
          </Button>
        </form>

        <p className="login-hint">
          Usuario: <strong>Lina06</strong> · Contraseña: <strong>1234</strong>
        </p>
      </motion.div>
    </div>
  );
}
