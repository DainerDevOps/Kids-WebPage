/**
 * gamesCatalog.js
 * Fuente única de verdad para los metadatos de cada juego (id, nombre,
 * descripción, color, icono y ruta). Se usa en el Dashboard, el Sidebar
 * y las estadísticas para no repetir esta información en varios lugares.
 */

export const GAMES_CATALOG = [
  {
    id: "hangman",
    name: "Ahorcado Educativo",
    shortName: "Ahorcado",
    description:
      "Adivina palabras de animales, frutas, colores y profesiones letra por letra.",
    icon: "🎯",
    color: "var(--color-indigo)",
    path: "/juego/ahorcado",
  },
  {
    id: "memory",
    name: "Memoria",
    shortName: "Memoria",
    description:
      "Voltea las cartas y encuentra todas las parejas antes de que se acabe el tiempo.",
    icon: "🧠",
    color: "var(--color-pink)",
    path: "/juego/memoria",
  },
  {
    id: "puzzle",
    name: "Rompecabezas",
    shortName: "Puzzle",
    description:
      "Arrastra las piezas y arma la imagen completa lo más rápido que puedas.",
    icon: "🧩",
    color: "var(--color-amber)",
    path: "/juego/puzzle",
  },
  {
    id: "minesweeper",
    name: "Buscaminas Infantil",
    shortName: "Buscaminas",
    description:
      "Descubre casillas seguras y evita las bombas con dibujos divertidos.",
    icon: "💣",
    color: "var(--color-cyan)",
    path: "/juego/buscaminas",
  },
  {
    id: "wordsearch",
    name: "Palabras Ocultas",
    shortName: "Sopa de Letras",
    description:
      "Encuentra palabras escondidas sobre animales, escuela y naturaleza.",
    icon: "🔎",
    color: "var(--color-green)",
    path: "/juego/sopa-de-letras",
  },
];

export function getGameMeta(id) {
  return GAMES_CATALOG.find((g) => g.id === id);
}
