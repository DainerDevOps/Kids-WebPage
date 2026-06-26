import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "../components/Layout/Layout";

import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Stats from "../pages/Stats/Stats";
import NotFound from "../pages/NotFound/NotFound";

import Hangman from "../games/Hangman/Hangman";
import Memory from "../games/Memory/Memory";
import Puzzle from "../games/Puzzle/Puzzle";
import Minesweeper from "../games/Minesweeper/Minesweeper";
import WordSearch from "../games/WordSearch/WordSearch";

/**
 * AppRoutes
 * Mapa de navegación completo de la aplicación. Las rutas internas
 * comparten el Layout (sidebar) y están protegidas por sesión.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/estadisticas" element={<Stats />} />
        <Route path="/juego/ahorcado" element={<Hangman />} />
        <Route path="/juego/memoria" element={<Memory />} />
        <Route path="/juego/puzzle" element={<Puzzle />} />
        <Route path="/juego/buscaminas" element={<Minesweeper />} />
        <Route path="/juego/sopa-de-letras" element={<WordSearch />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
