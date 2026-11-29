
import { RotateCcw } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const ResultModal = ({
    isOpen,
    gameWon,
    secretWord,
    currentRow,
    resetGame,
}) => {
    const { activeTheme } = useTheme();

    const score = gameWon
        ? ({ 1: 100, 2: 80, 3: 60, 4: 40, 5: 25, 6: 10 }[currentRow] || 0)
        : 0;

    if (!isOpen) {
        return null;
    }

    const cardStyle = {
        backgroundColor: activeTheme.surface,
        borderColor: activeTheme.border
    };

    const secondaryCardStyle = {
        backgroundColor: activeTheme.background,
        borderColor: activeTheme.border
    };

    return (
        <div className="animate-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
            <div
                className="animate-modal w-[90%] max-w-md rounded-2xl border p-6 shadow-2xl"
                style={{
                    ...cardStyle,
                    color: activeTheme.text,
                    boxShadow: `0 25px 50px ${activeTheme.border}`
                }}
            >

                {/* RESULT BADGE */}
                <div className="mb-4 flex justify-center">
                    <span
                        className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-widest ${
                            gameWon
                                ? "bg-green-400/15 text-green-400"
                                : "bg-red-400/15 text-red-400"
                        }`}
                    >
                        {gameWon ? "GAME WON" : "GAME OVER"}
                    </span>
                </div>

                {/* HEADING */}
                <h2
                    className="text-center font-wordly text-4xl font-bold"
                    style={{ color: activeTheme.accent }}
                >
                    {gameWon ? "Brilliant!" : "Nice Try!"}
                </h2>

                <p
                    className="mt-2 text-center text-sm"
                    style={{ color: activeTheme.muted }}
                >
                    {gameWon
                        ? "You cracked the word!"
                        : "Better luck next time!"}
                </p>

                {/* SECRET WORD */}
                <div className="mt-6">
                    <p
                        className="mb-3 text-center text-xs font-semibold uppercase tracking-widest"
                        style={{ color: activeTheme.muted }}
                    >
                        The Word Was
                    </p>

                    <div className="flex justify-center gap-2">
                        {secretWord.split("").map((letter, index) => (
                            <div
                                key={index}
                                className={`
                                    flex h-11 w-11 items-center justify-center
                                    rounded-lg border font-wordly text-xl font-bold
                                    ${gameWon
                                        ? "border-green-400/50 bg-green-500 text-white"
                                        : ""
                                    }
                                `}
                                style={!gameWon ? secondaryCardStyle : {}}
                            >
                                {letter}
                            </div>
                        ))}
                    </div>
                </div>

                {/* STATS */}
                <div className="mt-6 grid grid-cols-2 gap-3">

                    {/* SCORE */}
                    <div
                        className="rounded-xl border p-4 text-center"
                        style={secondaryCardStyle}
                    >
                        <p
                            className="font-wordly text-3xl font-bold"
                            style={{ color: activeTheme.accent }}
                        >
                            {score}
                        </p>

                        <p
                            className="mt-1 text-xs font-semibold tracking-wider"
                            style={{ color: activeTheme.muted }}
                        >
                            YOUR SCORE
                        </p>
                    </div>

                    {/* ATTEMPTS */}
                    <div
                        className="rounded-xl border p-4 text-center"
                        style={secondaryCardStyle}
                    >
                        <p
                            className="font-wordly text-3xl font-bold"
                            style={{ color: activeTheme.secondary }}
                        >
                            {currentRow}/6
                        </p>

                        <p
                            className="mt-1 text-xs font-semibold tracking-wider"
                            style={{ color: activeTheme.muted }}
                        >
                            ATTEMPTS
                        </p>
                    </div>
                </div>

                {/* PLAY AGAIN */}
                <button
                    onClick={resetGame}
                    className="
                        mt-6 flex w-full items-center justify-center gap-2
                        rounded-xl py-3 font-bold tracking-wide text-white
                        shadow-lg transition duration-200
                        hover:scale-[1.02] active:scale-95 cursor-pointer
                    "
                    style={{
                        backgroundColor: activeTheme.primary,
                        boxShadow: `0 8px 20px ${activeTheme.border}`
                    }}
                >
                    <RotateCcw size={18} />
                    PLAY AGAIN
                </button>

            </div>
        </div>
    );
};

export default ResultModal;
