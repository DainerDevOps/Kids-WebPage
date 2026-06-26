import { Outlet } from "react-router-dom";

import Sidebar from "../Sidebar/Sidebar";
import RewardModal from "../RewardModal/RewardModal";
import { useProgress } from "../../context/ProgressContext";
import { getGameMeta } from "../../utils/gamesCatalog.js";
import "./Layout.css";

/**
 * Layout
 * Estructura común de todas las páginas internas (después del login):
 * Sidebar fijo + área de contenido. También escucha `lastReward` del
 * ProgressContext para mostrar el modal de celebración sin que cada
 * juego tenga que implementarlo por separado.
 */
export default function Layout() {
  const { lastReward, clearReward } = useProgress();
  const gameName = lastReward ? getGameMeta(lastReward.gameId)?.name : "";

  return (
    <div className="layout">
      <Sidebar />
      <main className="layout-content">
        <Outlet />
      </main>
      {lastReward && (
        <RewardModal
          reward={lastReward}
          gameName={gameName}
          onClose={clearReward}
        />
      )}
    </div>
  );
}
