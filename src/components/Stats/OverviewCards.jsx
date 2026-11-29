
import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";

const OverviewCards = () => {
    const [gameHistory, setGameHistory] = useState([]);
    const { activeTheme } = useTheme();

    // Load saved game history
    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem("wordlyGameHistory");

            if (savedHistory) {
                const parsedHistory = JSON.parse(savedHistory);

                if (Array.isArray(parsedHistory)) {
                    setGameHistory(parsedHistory);
                }
            }
        } catch (error) {
            console.error("Error loading statistics:", error);
        }
    }, []);

    // Calculate Games Played
    const gamesPlayed = gameHistory.length;

    // Calculate Win Rate
    const totalWins = gameHistory.filter(
        (game) => game.result === "Won"
    ).length;

    const winRate = gamesPlayed
        ? Math.round((totalWins / gamesPlayed) * 100)
        : 0;

    // Calculate Current Streak
    let currentStreak = 0;

    for (const game of gameHistory) {
        if (game.result === "Won") {
            currentStreak++;
        } else {
            break;
        }
    }

    // Calculate Best Streak
    let bestStreak = 0;
    let streak = 0;

    const chronologicalHistory = [...gameHistory].reverse();

    chronologicalHistory.forEach((game) => {
        if (game.result === "Won") {
            streak++;
            bestStreak = Math.max(bestStreak, streak);
        } else {
            streak = 0;
        }
    });

    // Overview cards
    const stats = [
        {
            title: "Games Played",
            value: gamesPlayed,
            icon: "🎮",
        },
        {
            title: "Win Rate",
            value: `${winRate}%`,
            icon: "🏆",
        },
        {
            title: "Current Streak",
            value: currentStreak,
            icon: "🔥",
        },
        {
            title: "Best Streak",
            value: bestStreak,
            icon: "⚡",
        }
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className="
                        rounded-2xl border p-4 sm:p-5
                        shadow-lg transition duration-200
                        hover:-translate-y-1
                    "
                    style={{
                        backgroundColor: activeTheme.surface,
                        borderColor: activeTheme.border,
                    }}
                >
                    {/* CARD HEADER */}
                    <div className="flex items-center justify-between">
                        <p
                            className="text-xs sm:text-sm"
                            style={{ color: activeTheme.muted }}
                        >
                            {stat.title}
                        </p>

                        <span className="text-xl">
                            {stat.icon}
                        </span>
                    </div>

                    {/* STAT VALUE */}
                    <h2
                        className="
                            mt-4 text-3xl sm:text-4xl
                            font-bold font-wordly
                        "
                        style={{ color: activeTheme.accent }}
                    >
                        {stat.value}
                    </h2>
                </div>
            ))}
        </div>
    );
};

export default OverviewCards;
