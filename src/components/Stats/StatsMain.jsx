
import { useState } from "react";
import { Link } from "react-router-dom";
import { House, Settings as SettingsIcon } from "lucide-react";

import OverviewCards from "./OverviewCards";
import GuessDistribution from "./GuessDistribution";
import RecentGames from "./RecentGames";

import Settings from "../home/Settings";
import { useTheme } from "../../context/ThemeContext";

const StatsMain = () => {
    const { activeTheme } = useTheme();
    const [settingsOpen, setSettingsOpen] = useState(false);

    return (
        <>
            <main
                className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
                style={{ color: activeTheme.text }}
            >
                {/* STATS PAGE HEADER */}
                <div
                    className="mb-8 flex items-center justify-between rounded-2xl border px-3 py-3 sm:px-5 lg:hidden"
                    style={{
                        backgroundColor: activeTheme.surface,
                        borderColor: activeTheme.border,
                        boxShadow: `0 0 15px ${activeTheme.border}`,
                    }}
                >
                    {/* HOME BUTTON */}
                    <Link
                        to="/"
                        aria-label="Go to Home"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105"
                        style={{
                            color: activeTheme.accent,
                            borderColor: activeTheme.border,
                            backgroundColor: `${activeTheme.primary}20`,
                        }}
                    >
                        <House size={23} />
                    </Link>

                    {/* WORDLY LOGO */}
                    <Link to="/" aria-label="Wordly Home">
                        <img
                            src="/images/logo.png"
                            alt="Wordly"
                            className="h-10 w-28 object-contain sm:h-12 sm:w-36"
                        />
                    </Link>

                    {/* SETTINGS BUTTON */}
                    <button
                        type="button"
                        onClick={() => setSettingsOpen(true)}
                        aria-label="Open Settings"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105 hover:rotate-45"
                        style={{
                            color: activeTheme.accent,
                            borderColor: activeTheme.border,
                            backgroundColor: `${activeTheme.primary}20`,
                        }}
                    >
                        <SettingsIcon size={23} />
                    </button>
                </div>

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

            {/* SETTINGS MODAL */}
            <Settings
                isOpen={settingsOpen}
                onClose={() => setSettingsOpen(false)}
            />
        </>
    );
};

export default StatsMain;
