import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";
import { authService } from "../utils/authservice.js";

const AuthContext = createContext(null);

/**
 * AuthProvider
 * Expone el estado de sesión (usuario logueado) y las acciones
 * login/logout a toda la aplicación. La sesión se persiste en
 * localStorage a través de authService.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getSession());

  const login = useCallback((username, password) => {
    const { ok, user: loggedUser } = authService.login(username, password);
    if (ok) setUser(loggedUser);
    return ok;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: !!user, login, logout }),
    [user, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
