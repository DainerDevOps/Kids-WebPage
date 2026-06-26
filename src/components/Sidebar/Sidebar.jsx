import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { GAMES_CATALOG } from "../../utils/gamesCatalog";
import { useAuth } from "../../context/AuthContext";
import "./Sidebar.css";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Inicio", icon: "🏠" },
  ...GAMES_CATALOG.map((g) => ({
    to: g.path,
    label: g.shortName,
    icon: g.icon,
  })),
  { to: "/estadisticas", label: "Estadísticas", icon: "📊" },
];

/**
 * Sidebar
 * Navegación lateral persistente con acceso a todos los juegos,
 * estadísticas y cierre de sesión. En móvil se colapsa en un menú
 * deslizable activado con un botón hamburguesa.
 */
export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <button
        className="sidebar-toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label="Abrir menú"
      >
        {open ? "✖️" : "☰"}
      </button>

      {open && (
        <div className="sidebar-backdrop" onClick={() => setOpen(false)} />
      )}

      <motion.aside
        className={`sidebar ${open ? "sidebar-open" : ""}`}
        initial={false}
      >
        <div className="sidebar-logo">
          <span className="sidebar-logo-emoji">⭐</span>
          <span className="sidebar-logo-text">
            Aprende
            <br />
            Jugando
          </span>
        </div>

        {user && (
          <div className="sidebar-user">
            <span>👋</span>
            <span>Hola, {user.displayName}</span>
          </div>
        )}

        <nav className="sidebar-nav">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "active" : ""}`
                  }
                  onClick={() => setOpen(false)}
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
          <span className="sidebar-icon">🚪</span>
          <span>Cerrar Sesión</span>
        </button>
      </motion.aside>
    </>
  );
}
