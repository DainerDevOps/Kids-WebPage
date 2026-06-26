/**
 * authService.js
 * Simula un login real sin backend. Las credenciales están fijas a
 * propósito porque la app es 100% frontend (requerimiento del proyecto).
 */
import { storageService } from "./storageService";

const VALID_USER = {
  username: "Lina06",
  password: "1234",
  displayName: "Lina",
};

export const authService = {
  /** Verifica credenciales y devuelve { ok, user } */
  login(username, password) {
    const ok =
      username.trim().toLowerCase() === VALID_USER.username.toLowerCase() &&
      password === VALID_USER.password;

    if (ok) {
      const session = {
        username: VALID_USER.username,
        displayName: VALID_USER.displayName,
      };
      storageService.writeJSON(storageService.KEYS.AUTH, session);
      return { ok: true, user: session };
    }
    return { ok: false, user: null };
  },

  logout() {
    storageService.remove(storageService.KEYS.AUTH);
  },

  getSession() {
    return storageService.readJSON(storageService.KEYS.AUTH, null);
  },
};
