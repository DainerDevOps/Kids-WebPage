import { motion } from "framer-motion";

const ALPHABET = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");

const keyVariants = {
  idle: { scale: 1 },
  tap: { scale: 0.88 },
};

export default function HangmanKeyboard({
  guessedLetters = [],
  correctLetters = [],
  onLetter,
  disabled = false,
}) {
  return (
    <div
      className="hangman-keyboard"
      role="group"
      aria-label="Teclado de letras"
    >
      {ALPHABET.map((letter) => {
        const isGuessed = guessedLetters.includes(letter);
        const isCorrect = correctLetters.includes(letter);
        const isWrong = isGuessed && !isCorrect;
        const isDisabled = disabled || isGuessed;

        let stateClass = "";
        if (isCorrect) stateClass = "hangman-key--correct";
        else if (isWrong) stateClass = "hangman-key--wrong";

        return (
          <motion.button
            key={letter}
            className={`hangman-key ${stateClass}`}
            onClick={() => !isDisabled && onLetter(letter)}
            disabled={isDisabled}
            aria-label={`Letra ${letter}${isCorrect ? ", correcta" : isWrong ? ", incorrecta" : ""}`}
            aria-pressed={isGuessed}
            variants={keyVariants}
            initial="idle"
            whileTap={!isDisabled ? "tap" : "idle"}
            whileHover={!isDisabled ? { scale: 1.12, y: -2 } : {}}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            {letter}
          </motion.button>
        );
      })}
    </div>
  );
}
