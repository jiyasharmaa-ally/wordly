
import { useState } from "react";

import Nav from "../components/home/Nav";
import GameGrid from "../components/Play/GameGrid";
import GameHeader from "../components/Play/GameHeader";
import Keyboard from "../components/Play/Keyboard";
import ResultModal from "../components/Play/ResultModal";

import useWordly from "../hooks/useWordly";
import { useTheme } from "../context/ThemeContext";

const Play = () => {
    const [isToastClosing, setIsToastClosing] = useState(false);

    const game = useWordly();
    const { activeTheme } = useTheme();

    return (
        <div
            className="flex min-h-screen min-w-0 flex-col gap-4"
            style={{
                backgroundColor: activeTheme.background,
                color: activeTheme.text
            }}
        >
            <Nav />

            <GameHeader
                resetGame={game.resetGame}
                currentRow={game.currentRow}
                getHint={game.getHint}
                hintUsed={game.hintUsed}
            />

            {/* GAME STATUS */}
            <div
                className="text-center"
                style={{ color: activeTheme.accent }}
            >
                {game.gameWon
                    ? "Congratulations! You won the game!"
                    : game.gameLost
                        ? `Game over! The word was ${game.secretWord}`
                        : ""
                }
            </div>

            <div className="
                grid grid-cols-1 lg:grid-cols-[2fr_3fr]
                items-center gap-6
                w-full max-w-[1500px]
                mx-auto
                px-6 lg:px-12 xl:px-16
            ">

                {/* LOADING */}
                {game.isWordLoading && (
                    <p
                        className="text-center animate-pulse"
                        style={{ color: activeTheme.accent }}
                    >
                        Loading new word...
                    </p>
                )}

                {/* GAME GRID */}
                <div className="min-w-0 flex justify-center">
                    <GameGrid
                        currentGuess={game.currentGuess}
                        currentRow={game.currentRow}
                        guesses={game.guesses}
                        guessResults={game.guessResults}
                    />
                </div>

                {/* ERROR / HINT TOAST */}
                {(game.error || game.hintMessage) && (
                    <div
                        className="
                            fixed lg:right-55 right-15
                            lg:top-54 top-165
                            z-50 -translate-x-1/2
                            rounded-xl border px-6 py-3
                            shadow-lg animate-overlay
                        "
                        style={{
                            backgroundColor: activeTheme.surface,
                            borderColor: game.hintMessage
                                ? activeTheme.border
                                : "rgba(248, 113, 113, 0.4)"
                        }}
                    >
                        <p
                            className="whitespace-nowrap text-sm font-semibold"
                            style={{
                                color: game.hintMessage
                                    ? "#FACC15"
                                    : "#F87171"
                            }}
                        >
                            {game.hintMessage || game.error}
                        </p>
                    </div>
                )}

                {/* CHECKING */}
                {game.isChecking && (
                    <p
                        className="text-center text-sm animate-pulse"
                        style={{ color: activeTheme.secondary }}
                    >
                        Checking word...
                    </p>
                )}

                {/* KEYBOARD */}
                <div className="min-w-0 flex justify-center">
                    <Keyboard
                        addLetter={game.addLetter}
                        removeLetter={game.removeLetter}
                        submitGuess={game.submitGuess}
                        keyboardColors={game.keyboardColors}
                        isChecking={game.isChecking}
                        isWordLoading={game.isWordLoading}
                    />
                </div>

            </div>

            {/* RESULT MODAL */}
            <ResultModal
                isOpen={game.gameWon || game.gameLost}
                gameWon={game.gameWon}
                secretWord={game.secretWord}
                currentRow={game.currentRow}
                resetGame={game.resetGame}
            />
        </div>
    );
};

export default Play;
