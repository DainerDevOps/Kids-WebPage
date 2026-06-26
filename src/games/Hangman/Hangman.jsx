// import { useNavigate } from "react-router-dom";
// import Button from "../../components/Button/Button";
// import "./Hangman.css";

// export default function Hangman() {
//   const navigate = useNavigate();

//   return (
//     <div className="game-page">
//       <div className="game-card card">
//         <h1>Ahorcado Educativo</h1>
//         <p>Próximamente</p>
//         <Button onClick={() => navigate("/dashboard")} fullWidth>
//           Volver al Dashboard
//         </Button>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { useProgress } from "../../context/ProgressContext";
import useTimer from "../../hooks/useTimer";
// import { wordsData } from "../../services/wordsData.js";
import { HANGMAN_CATEGORIES } from "../../services/wordsData";
import HangmanDrawing from "./HangmanDrawing";
import HangmanWord from "./HangmanWord";
import HangmanKeyboard from "./HangmanKeyboard";
import HangmanCategory from "./HangmanCategory";
import HangmanResult from "./HangmanResult";
import Mascot from "../../components/Mascot/Mascot";
import Button from "../../components/Button/Button";

import "./Hangman.css";

// ── Constantes ────────────────────────────────────────────────
const MAX_ERRORS = 6;
const GAME_ID = "hangman";

// ── Utilidades ────────────────────────────────────────────────
function getRandomWord(words) {
  return words[Math.floor(Math.random() * words.length)];
}

function calcScore(won, wrongCount, timeUsed) {
  if (!won) return 0;
  const baseScore = 100;
  const errorPenal = wrongCount * 10;
  const timePenal = Math.floor(timeUsed / 10) * 2;
  return Math.max(10, baseScore - errorPenal - timePenal);
}

// ── Pantallas ─────────────────────────────────────────────────
const SCREEN = {
  CATEGORY: "category",
  PLAYING: "playing",
  RESULT: "result",
};

// ── Componente ────────────────────────────────────────────────
export default function Hangman() {
  const navigate = useNavigate();
  const { recordResult } = useProgress();

  // Pantalla activa
  const [screen, setScreen] = useState(SCREEN.CATEGORY);

  // Estado de la categoría y palabra seleccionada
  const [category, setCategory] = useState(null);
  const [currentWord, setCurrentWord] = useState("");
  const [hint, setHint] = useState("");

  // Estado del juego
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongCount, setWrongCount] = useState(0);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  // Mascota hint
  const [mascotMsg, setMascotMsg] = useState("");

  // Timer — arranca al entrar a PLAYING, para al terminar
  const {
    seconds: time,
    start: startTimer,
    pause: stopTimer,
    reset: resetTimer,
  } = useTimer();

  // ── Derivados ──────────────────────────────────────────────
  const wordUpper = currentWord.toUpperCase();
  const wordLetters = [...new Set(wordUpper.replace(/ /g, "").split(""))];
  const correctLetters = guessedLetters.filter((l) => wordUpper.includes(l));
  const wrongLetters = guessedLetters.filter((l) => !wordUpper.includes(l));

  const isWon = wordLetters.every((l) => guessedLetters.includes(l));
  const isLost = wrongCount >= MAX_ERRORS;

  // ── Categorías disponibles desde wordsData ─────────────────
  const categories = Object.entries(HANGMAN_CATEGORIES).map(([id, data]) => ({
    id,
    label: data.label ?? id,
    words: data.words ?? data,
  }));

  // ── Seleccionar categoría e iniciar partida ────────────────
  const startGame = useCallback(
    (cat) => {
      const wordEntry = getRandomWord(cat.words);
      const word = typeof wordEntry === "object" ? wordEntry.word : wordEntry;
      const wordHint = typeof wordEntry === "object" ? wordEntry.hint : "";

      setCategory(cat);
      setCurrentWord(word);
      setHint(wordHint);
      setGuessedLetters([]);
      setWrongCount(0);
      setScore(0);
      setGameOver(false);
      setWon(false);
      setMascotMsg("¡Adivina la palabra letra por letra!");
      resetTimer();
      startTimer();
      setScreen(SCREEN.PLAYING);
    },
    [resetTimer, startTimer],
  );

  // ── Manejar letra presionada ───────────────────────────────
  const handleLetter = useCallback(
    (letter) => {
      if (gameOver || guessedLetters.includes(letter)) return;

      const isCorrect = wordUpper.includes(letter);
      const nextGuessed = [...guessedLetters, letter];
      const nextWrong = isCorrect ? wrongCount : wrongCount + 1;

      setGuessedLetters(nextGuessed);
      if (!isCorrect) setWrongCount(nextWrong);

      // Mensajes de mascota
      if (isCorrect) {
        setMascotMsg("¡Muy bien! ¡Esa letra está! 🎉");
      } else {
        const remaining = MAX_ERRORS - nextWrong;
        if (remaining <= 1) setMascotMsg("¡Cuidado! ¡Último intento! 😰");
        else if (remaining <= 2) setMascotMsg("¡Piensa bien la siguiente! 🤔");
        else setMascotMsg("¡Esa no era! Sigue intentando 💪");
      }
    },
    [gameOver, guessedLetters, wordUpper, wrongCount],
  );

  // ── Detectar fin de partida ────────────────────────────────
  useEffect(() => {
    if (screen !== SCREEN.PLAYING || gameOver) return;

    if (isWon || isLost) {
      stopTimer();
      const finalScore = calcScore(isWon, wrongCount, time);
      setScore(finalScore);
      setGameOver(true);
      setWon(isWon);

      // Registrar en ProgressContext
      recordResult(GAME_ID, {
        won: isWon,
        score: finalScore,
        time: time,
      });

      // Pequeño delay antes de mostrar resultado
      setTimeout(() => setScreen(SCREEN.RESULT), 1200);
    }
  }, [
    isWon,
    isLost,
    gameOver,
    screen,
    stopTimer,
    time,
    wrongCount,
    category,
    recordResult,
  ]);

  // ── Handlers de HangmanResult ──────────────────────────────
  const handlePlayAgain = () => startGame(category);
  const handleChangeCategory = () => {
    resetTimer();
    setScreen(SCREEN.CATEGORY);
  };
  const handleDashboard = () => navigate("/dashboard");

  // ── Render: Categoría ──────────────────────────────────────
  if (screen === SCREEN.CATEGORY) {
    return (
      <div className="hangman-page">
        <HangmanCategory categories={categories} onSelect={startGame} />
      </div>
    );
  }

  // ── Render: Resultado ──────────────────────────────────────
  if (screen === SCREEN.RESULT) {
    return (
      <div className="hangman-page">
        <HangmanResult
          won={won}
          word={currentWord}
          score={score}
          timeUsed={time}
          wrongCount={wrongCount}
          category={category?.label ?? ""}
          onPlayAgain={handlePlayAgain}
          onChangeCategory={handleChangeCategory}
          onDashboard={handleDashboard}
        />
      </div>
    );
  }

  // ── Render: Jugando ────────────────────────────────────────
  return (
    <div className="hangman-page">
      <motion.div
        className="hangman-game"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header: categoría + timer + intentos */}
        <div className="hangman-game__header">
          <span className="hangman-game__category">📚 {category?.label}</span>
          <span className="hangman-game__timer">⏱️ {time}s</span>
          <span className="hangman-game__lives">
            {"❤️".repeat(MAX_ERRORS - wrongCount)}
            {"🖤".repeat(wrongCount)}
          </span>
        </div>

        {/* Dibujo del ahorcado */}
        <div className="hangman-game__drawing">
          <HangmanDrawing wrongCount={wrongCount} />
        </div>

        {/* Pista si existe */}
        {hint && (
          <p className="hangman-game__hint">
            💡 Pista: <em>{hint}</em>
          </p>
        )}

        {/* Palabra con guiones */}
        <div className="hangman-game__word">
          <HangmanWord
            word={currentWord}
            guessedLetters={guessedLetters}
            won={isWon}
            lost={isLost}
          />
        </div>

        {/* Mascota con mensajes dinámicos */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mascotMsg}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Mascot
              mood={
                isWon
                  ? "celebrando"
                  : isLost
                    ? "triste"
                    : wrongCount >= 4
                      ? "pensando"
                      : "feliz"
              }
              message={mascotMsg}
              size={90}
            />
          </motion.div>
        </AnimatePresence>

        {/* Teclado */}
        <HangmanKeyboard
          guessedLetters={guessedLetters}
          correctLetters={correctLetters}
          onLetter={handleLetter}
          disabled={gameOver}
        />

        {/* Botón salir */}
        <div className="hangman-game__footer">
          <Button variant="ghost" onClick={handleDashboard}>
            ← Salir
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
