import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";
import { progressService } from "../utils/progressService";

const ProgressContext = createContext(null);

/**
 * ProgressProvider
 * Centraliza el progreso del jugador (juegos completados, puntajes,
 * tiempo jugado, nivel y medallas). Cualquier juego puede reportar un
 * resultado con `recordResult` y el resto de la app (Dashboard,
 * Estadísticas, Sidebar) se mantiene sincronizado automáticamente.
 */
export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => progressService.getProgress());
  // Última recompensa obtenida, usada para mostrar el modal de celebración
  const [lastReward, setLastReward] = useState(null);

  const recordResult = useCallback((gameId, result) => {
    const {
      progress: updated,
      medal,
      leveledUp,
    } = progressService.recordResult(gameId, result);
    setProgress(updated);
    if (medal) {
      setLastReward({ gameId, medal, leveledUp, score: result.score });
    }
    return { medal, leveledUp };
  }, []);

  const clearReward = useCallback(() => setLastReward(null), []);

  const resetProgress = useCallback(() => {
    setProgress(progressService.reset());
  }, []);

  const value = useMemo(
    () => ({ progress, recordResult, lastReward, clearReward, resetProgress }),
    [progress, recordResult, lastReward, clearReward, resetProgress],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx)
    throw new Error("useProgress debe usarse dentro de ProgressProvider");
  return ctx;
}
