/**
 * wordsData.js
 * Banco de datos de palabras educativas, organizado por categoría.
 * Lo usan el juego de Ahorcado y el de Palabras Ocultas (Sopa de Letras).
 * Las palabras van sin tildes y en mayúsculas para simplificar la lógica
 * de comparación letra por letra y la construcción de la grilla.
 */

export const HANGMAN_CATEGORIES = {
  animales: {
    label: "Animales",
    icon: "🐾",
    words: [
      { word: "JIRAFA", clue: "Tiene el cuello muy largo", emoji: "🦒" },
      { word: "ELEFANTE", clue: "Es muy grande y tiene trompa", emoji: "🐘" },
      { word: "LEON", clue: "Es el rey de la selva", emoji: "🦁" },
      {
        word: "DELFIN",
        clue: "Vive en el mar y es muy inteligente",
        emoji: "🐬",
      },
      { word: "TORTUGA", clue: "Es muy lenta y tiene caparazon", emoji: "🐢" },
      { word: "MARIPOSA", clue: "Vuela y tiene alas de colores", emoji: "🦋" },
    ],
  },
  frutas: {
    label: "Frutas",
    icon: "🍎",
    words: [
      { word: "MANZANA", clue: "Puede ser roja o verde", emoji: "🍎" },
      {
        word: "PLATANO",
        clue: "Es amarillo y a los monos les encanta",
        emoji: "🍌",
      },
      { word: "FRESA", clue: "Es roja con puntitos", emoji: "🍓" },
      {
        word: "SANDIA",
        clue: "Es verde por fuera y roja por dentro",
        emoji: "🍉",
      },
      {
        word: "PINA",
        clue: "Tiene forma de corona y es tropical",
        emoji: "🍍",
      },
      { word: "UVA", clue: "Crece en racimos pequenos", emoji: "🍇" },
    ],
  },
  colores: {
    label: "Colores",
    icon: "🎨",
    words: [
      { word: "AMARILLO", clue: "Es el color del sol", emoji: "🟡" },
      { word: "MORADO", clue: "Es el color de las uvas", emoji: "🟣" },
      { word: "NARANJA", clue: "Es el color de las naranjas", emoji: "🟠" },
      { word: "VERDE", clue: "Es el color de las plantas", emoji: "🟢" },
      { word: "CELESTE", clue: "Es el color del cielo", emoji: "🔵" },
      { word: "ROSADO", clue: "Es un color muy dulce", emoji: "🌸" },
    ],
  },
  profesiones: {
    label: "Profesiones",
    icon: "👩‍🚀",
    words: [
      { word: "DOCTORA", clue: "Cuida la salud de las personas", emoji: "🩺" },
      { word: "BOMBERO", clue: "Apaga incendios", emoji: "🚒" },
      { word: "MAESTRA", clue: "Ensena en la escuela", emoji: "📚" },
      { word: "ASTRONAUTA", clue: "Viaja al espacio", emoji: "🚀" },
      { word: "CHEF", clue: "Prepara deliciosas comidas", emoji: "👨‍🍳" },
      { word: "PINTOR", clue: "Crea obras de arte con colores", emoji: "🖌️" },
    ],
  },
};

export const WORDSEARCH_THEMES = {
  animales: {
    label: "Animales",
    icon: "🐾",
    words: ["GATO", "PERRO", "OSO", "PEZ", "LEON", "RANA"],
  },
  escuela: {
    label: "Escuela",
    icon: "🏫",
    words: ["LIBRO", "LAPIZ", "MESA", "TIZA", "AULA", "GOMA"],
  },
  naturaleza: {
    label: "Naturaleza",
    icon: "🌿",
    words: ["SOL", "LUNA", "RIO", "FLOR", "HOJA", "MAR"],
  },
};
