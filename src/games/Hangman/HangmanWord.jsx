import { motion, AnimatePresence } from "framer-motion";

export default function HangmanWord({
  word = "",
  guessedLetters = [],
  won = false,
  lost = false,
}) {
  const letters = word.toUpperCase().split("");

  return (
    <div className="hangman-word" aria-label={`Palabra: ${word}`}>
      {letters.map((letter, index) => {
        const isSpace = letter === " ";
        const isRevealed = guessedLetters.includes(letter) || lost;

        if (isSpace) {
          return <span key={index} className="hangman-word__space" />;
        }

        return (
          <span key={index} className="hangman-word__slot">
            <AnimatePresence mode="wait">
              {isRevealed ? (
                <motion.span
                  key="letter"
                  className={`hangman-word__letter ${
                    won ? "hangman-word__letter--won" : ""
                  } ${
                    lost && !guessedLetters.includes(letter)
                      ? "hangman-word__letter--missed"
                      : ""
                  }`}
                  initial={{ opacity: 0, y: -16, scale: 0.6 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 20,
                    delay: index * 0.04,
                  }}
                >
                  {letter}
                </motion.span>
              ) : (
                <motion.span
                  key="blank"
                  className="hangman-word__blank"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </AnimatePresence>
            {/* Línea base siempre visible */}
            <span className="hangman-word__line" />
          </span>
        );
      })}
    </div>
  );
}
