/**
 * progressService.js
 * Maneja todo el progreso del jugador: juegos completados, puntajes,
 * tiempo jugado y nivel alcanzado. Todo se persiste en localStorage.
 */
import { storageService } from "./storageService";
import { GAMES_CATALOG } from "../utils/gamesCatalog";
import { calculateMedal } from "../utils/helpers";

function emptyGameStats() {
  return {
    plays: 0,
    completed: 0,
    bestScore: 0,
    lastScore: 0,
    medal: null,
    timePlayed: 0,
  };
}

function defaultProgress() {
  const games = {};
  GAMES_CATALOG.forEach((g) => {
    games[g.id] = emptyGameStats();
  });
  return {
    totalScore: 0,
    totalTimePlayed: 0,
    level: 1,
    games,
  };
}

/** El nivel sube cada 150 puntos acumulados, sin techo */
function computeLevel(totalScore) {
  return Math.floor(totalScore / 150) + 1;
}

export const progressService = {
  getProgress() {
    const saved = storageService.readJSON(storageService.KEYS.PROGRESS, null);
    if (!saved) return defaultProgress();
    // Combina con el default por si se agregan juegos nuevos en el futuro
    const base = defaultProgress();
    return {
      ...base,
      ...saved,
      games: { ...base.games, ...saved.games },
    };
  },

  /**
   * Registra el resultado de una partida.
   * @param {string} gameId - id del juego (ver gamesCatalog)
   * @param {{score:number, time:number, won:boolean}} result
   * @returns {{progress: object, medal: string|null, leveledUp: boolean}}
   */
  recordResult(gameId, { score = 0, time = 0, won = false }) {
    const progress = this.getProgress();
    const gameStats = progress.games[gameId] || emptyGameStats();
    const previousLevel = progress.level;

    const medal = calculateMedal(score);
    const medalRank = { bronce: 1, plata: 2, oro: 3 };
    const bestMedalRank = Math.max(
      medalRank[gameStats.medal] || 0,
      medalRank[medal] || 0,
    );
    const bestMedal =
      Object.keys(medalRank).find((k) => medalRank[k] === bestMedalRank) ||
      gameStats.medal;

    gameStats.plays += 1;
    gameStats.completed += won ? 1 : 0;
    gameStats.lastScore = score;
    gameStats.bestScore = Math.max(gameStats.bestScore, score);
    gameStats.medal = bestMedal;
    gameStats.timePlayed += time;

    progress.games[gameId] = gameStats;
    progress.totalScore += score;
    progress.totalTimePlayed += time;
    progress.level = computeLevel(progress.totalScore);

    storageService.writeJSON(storageService.KEYS.PROGRESS, progress);

    return {
      progress,
      medal,
      leveledUp: progress.level > previousLevel,
    };
  },

  reset() {
    const fresh = defaultProgress();
    storageService.writeJSON(storageService.KEYS.PROGRESS, fresh);
    return fresh;
  },
};
