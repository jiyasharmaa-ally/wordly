
import {
    House,
    Gamepad2,
    ChartNoAxesColumn,
    Settings as SettingsIcon
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import Settings from "./Settings";

const Nav = () => {
    const location = useLocation();

    const [settingsOpen, setSettingsOpen] = useState(false);

    const { activeTheme } = useTheme();

    const navLinks = [
        {
            name: "Home",
            path: "/",
            icon: House,
            color: activeTheme.accent
        },
        {
            name: "How To Play",
            path: "/how-to-play",
            icon: Gamepad2,
            color: activeTheme.secondary
        },
        {
            name: "Stats",
            path: "/stats",
            icon: ChartNoAxesColumn,
            color: activeTheme.accent
        }
    ];

    const closeSettings = () => {
        setSettingsOpen(false);
    };

    return (
        <section
            className="px-4 py-4 text-white lg:px-12"
            style={{ backgroundColor: activeTheme.background }}
        >

            {/* NAVBAR */}
            <div
                className="
                    flex flex-row items-center justify-between
                    rounded-3xl border px-4 py-3
                    lg:h-20 lg:rounded-full lg:px-8 lg:py-0
                "
                style={{
                    backgroundColor: activeTheme.surface,
                    borderColor: activeTheme.border,
                    boxShadow: `0 0 15px ${activeTheme.border}`
                }}
            >

                {/* LOGO */}
                <Link
                    to="/"
                    className="h-12 w-28 shrink-0 lg:w-48"
                >
                    <img
                        src="/images/logo.png"
                        alt="Wordly logo"
                        className="h-full w-full object-contain"
                    />
                </Link>

                {/* DESKTOP NAVIGATION */}
                <nav className="hidden lg:block">
                    <ul className="
                        flex items-center justify-center
                        gap-8 font-wordly text-2xl
                    ">
                        {navLinks.map((item) => {
                            const Icon = item.icon;
                            const active = location.pathname === item.path;

                            return (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        style={active ? {
                                            color: item.color,
                                            borderColor: item.color,
                                            backgroundColor: `${item.color}15`
                                        } : {}}
                                        className={`
                                            flex items-center gap-2
                                            rounded-full border px-4 py-1.5
                                            transition-all duration-300
                                            ${active
                                                ? ""
                                                : "border-transparent hover:bg-white/5"
                                            }
                                        `}
                                    >
                                        <Icon size={22} />
                                        <span>{item.name}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* SETTINGS BUTTON */}
                <button
                    type="button"
                    onClick={() => setSettingsOpen(true)}
                    aria-label="Open settings"
                    aria-expanded={settingsOpen}
                    className="
                        cursor-pointer rounded-2xl border p-2.5
                        transition-all duration-300
                        hover:rotate-90
                    "
                    style={{
                        borderColor: activeTheme.border,
                        backgroundColor: `${activeTheme.primary}15`
                    }}
                >
                    <SettingsIcon size={28} />
                </button>

            </div>

            {/* SETTINGS MODAL */}
            <Settings
                isOpen={settingsOpen}
                onClose={closeSettings}
            />

        </section>
    );
};

export default Nav;
