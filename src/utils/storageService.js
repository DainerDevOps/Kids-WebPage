/**
 * storageService.js
 * Capa de acceso a LocalStorage. Centraliza todas las claves usadas por la
 * app para evitar strings mágicos repartidos por el código y facilitar
 * mantenimiento futuro (por ejemplo, si algún día se migra a un backend).
 */

const KEYS = {
  AUTH: "aj_auth",
  PROGRESS: "aj_progress",
};

/** Lee y parsea JSON de localStorage de forma segura */
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(`Error leyendo ${key} de localStorage:`, error);
    return fallback;
  }
}

/** Escribe JSON en localStorage de forma segura */
function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error escribiendo ${key} en localStorage:`, error);
    return false;
  }
}

export const storageService = {
  KEYS,
  readJSON,
  writeJSON,
  remove(key) {
    localStorage.removeItem(key);
  },
};
