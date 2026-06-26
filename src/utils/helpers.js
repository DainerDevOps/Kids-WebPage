/**
 * helpers.js
 * Funciones puras reutilizables por varios juegos y componentes.
 */

/** Mezcla un array sin mutar el original (Fisher-Yates) */
export function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Convierte segundos a formato mm:ss */
export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/** Elige un elemento aleatorio de un array */
export function pickRandom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/** Elige N elementos aleatorios distintos de un array */
export function pickRandomN(array, n) {
  return shuffleArray(array).slice(0, n);
}

/** Calcula la medalla obtenida según un puntaje 0-100 */
export function calculateMedal(score) {
  if (score >= 90) return "oro";
  if (score >= 70) return "plata";
  if (score >= 50) return "bronce";
  return null;
}

export const MEDAL_INFO = {
  oro: { emoji: "🥇", label: "Oro", color: "#F59E0B" },
  plata: { emoji: "🥈", label: "Plata", color: "#94A3B8" },
  bronce: { emoji: "🥉", label: "Bronce", color: "#B45309" },
};

/** Quita acentos para comparaciones de texto más permisivas */
export function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
