
import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";

const RecentGames = () => {
    const [games, setGames] = useState([]);
    const { activeTheme } = useTheme();

    // Load saved game history
    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem("wordlyGameHistory");

            if (savedHistory) {
                const parsedHistory = JSON.parse(savedHistory);

                if (Array.isArray(parsedHistory)) {
                    setGames(parsedHistory);
                }
            }
        } catch (error) {
            console.error("Error loading recent games:", error);
        }
    }, []);

    return (
        <div
            className="rounded-2xl border p-5 sm:p-6"
            style={{
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.border
            }}
        >

            {/* HEADING */}
            <h2
                className="mb-5 font-wordly text-2xl font-bold"
                style={{ color: activeTheme.accent }}
            >
                Recent Games
            </h2>

            {games.length === 0 ? (
                <p
                    className="py-8 text-center text-sm"
                    style={{ color: activeTheme.muted }}
                >
                    No games played yet. Start playing to see your history!
                </p>
            ) : (
                <div className="overflow-x-auto">
                    <div className="min-w-[480px]">

                        {/* TABLE HEADINGS */}
                        <div
                            className="grid grid-cols-4 border-b pb-3 text-sm font-semibold"
                            style={{
                                borderColor: activeTheme.border,
                                color: activeTheme.muted
                            }}
                        >
                            <span>Word</span>
                            <span className="text-center">Result</span>
                            <span className="text-center">Attempts</span>
                            <span className="text-right">Score</span>
                        </div>

                        {/* GAME ROWS */}
                        {games.slice(0, 10).map((game) => (
                            <div
                                key={game.id}
                                className="grid grid-cols-4 items-center border-b py-4 last:border-0"
                                style={{ borderColor: activeTheme.border }}
                            >
                                <span
                                    className="font-wordly text-lg font-bold tracking-widest"
                                    style={{ color: activeTheme.text }}
                                >
                                    {game.word}
                                </span>

                                {/* RESULT */}
                                <span
                                    className={`
                                        justify-self-center rounded-full
                                        px-3 py-1 text-xs font-semibold
                                        ${game.result === "Won"
                                            ? "bg-green-500/15 text-green-400"
                                            : "bg-red-500/15 text-red-400"
                                        }
                                    `}
                                >
                                    {game.result}
                                </span>

                                {/* ATTEMPTS */}
                                <span
                                    className="text-center text-sm"
                                    style={{ color: activeTheme.muted }}
                                >
                                    {game.attempts}/6
                                </span>

                                {/* SCORE */}
                                <span
                                    className="text-right font-semibold"
                                    style={{ color: activeTheme.secondary }}
                                >
                                    {game.score}
                                </span>
                            </div>
                        ))}

                    </div>
                </div>
            )}

        </div>
    );
};

export default RecentGames;
