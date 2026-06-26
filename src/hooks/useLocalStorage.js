import { useState, useCallback } from "react";

/**
 * useLocalStorage
 * Hook reutilizable que sincroniza un estado de React con una clave de
 * localStorage, similar a useState pero persistente entre sesiones.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setAndStore = useCallback(
    (newValue) => {
      setValue((prev) => {
        const resolved =
          typeof newValue === "function" ? newValue(prev) : newValue;
        try {
          localStorage.setItem(key, JSON.stringify(resolved));
        } catch (error) {
          console.error(`No se pudo guardar ${key}:`, error);
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, setAndStore];
}
