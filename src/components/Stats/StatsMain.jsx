
import OverviewCards from "./OverviewCards";
import GuessDistribution from "./GuessDistribution";
import RecentGames from "./RecentGames";

import { useTheme } from "../../context/ThemeContext";

const StatsMain = () => {
    const { activeTheme } = useTheme();

    return (
        <main
            className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
            style={{ color: activeTheme.text }}
        >

            {/* PAGE HEADING */}
            <div className="mb-8">
                <h1
                    className="font-wordly text-4xl font-bold sm:text-5xl"
                    style={{ color: activeTheme.accent }}
                >
                    Your Statistics
                </h1>

                <p
                    className="mt-2 text-sm sm:text-base"
                    style={{ color: activeTheme.muted }}
                >
                    Track your progress and see how you're improving.
                </p>
            </div>

            {/* OVERVIEW CARDS */}
            <OverviewCards />

            {/* GUESS DISTRIBUTION */}
            <div className="mt-8">
                <GuessDistribution />
            </div>

            {/* RECENT GAMES */}
            <div className="mt-8">
                <RecentGames />
            </div>

        </main>
    );
};

export default StatsMain;
