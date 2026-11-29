
import {
    House,
    Gamepad2,
    ChartNoAxesColumn,
    Settings,
    Palette,
    ChevronRight,
    ChevronLeft
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";

const Nav = () => {
    const location = useLocation();

    const [settingsOpen, setSettingsOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState("settings");

    const { themeName, setThemeName, themes, activeTheme } = useTheme();
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                settingsRef.current &&
                !settingsRef.current.contains(event.target)
            ) {
                setSettingsOpen(false);
                setActiveMenu("settings");
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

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
        setActiveMenu("settings");
    };
    const settingsRef = useRef(null);

    return (
        <section
            className="px-4 py-4 text-white lg:px-12"
            style={{ backgroundColor: activeTheme.background }}
        >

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
                <Link to="/" className="h-12 w-28 shrink-0 lg:w-48">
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

                {/* SETTINGS */}
                <div ref={settingsRef} className="relative shrink-0">
                    <button
                        onClick={() => {
                            if (settingsOpen) {
                                closeSettings();
                            } else {
                                setSettingsOpen(true);
                                setActiveMenu("settings");
                            }
                        }}
                        aria-label="Open settings"
                        aria-expanded={settingsOpen}
                        className="
                            cursor-pointer rounded-2xl border p-2.5
                            transition-all duration-300 hover:rotate-90
                        "
                        style={{
                            borderColor: activeTheme.border,
                            backgroundColor: `${activeTheme.primary}15`
                        }}
                    >
                        <Settings size={28} />
                    </button>

                    {/* SETTINGS DROPDOWN */}
                    {settingsOpen && (
                        <div
                            className="
                                absolute right-0 top-full z-50 mt-3
                                w-64 rounded-2xl border p-3
                                animate-overlay
                            "
                            style={{
                                backgroundColor: activeTheme.surface,
                                borderColor: activeTheme.border,
                                boxShadow: `0 0 20px ${activeTheme.border}`
                            }}
                        >

                            {/* MAIN SETTINGS MENU */}
                            {activeMenu === "settings" && (
                                <div>
                                    <h3
                                        className="px-3 py-2 text-sm font-semibold"
                                        style={{ color: activeTheme.muted }}
                                    >
                                        Settings
                                    </h3>

                                    <button
                                        onClick={() => setActiveMenu("themes")}
                                        className="
                                            flex w-full items-center justify-between
                                            rounded-xl px-4 py-3
                                            font-wordly text-xl
                                            transition-all hover:bg-white/10 cursor-pointer
                                        "
                                        style={{ color: activeTheme.text }}
                                    >
                                        <span className="flex items-center gap-3">
                                            <Palette
                                                size={22}
                                                style={{ color: activeTheme.accent }}
                                            />
                                            Themes
                                        </span>

                                        <ChevronRight
                                            size={20}
                                            style={{ color: activeTheme.muted }}
                                        />
                                    </button>

                                </div>
                            )}

                            {/* THEMES SUBMENU */}
                            {activeMenu === "themes" && (
                                <div>

                                    {/* BACK BUTTON */}
                                    <button
                                        onClick={() => setActiveMenu("settings")}
                                        className="
                                            flex items-center gap-2
                                            rounded-lg px-2 py-2
                                            text-sm font-semibold
                                            transition-all hover:bg-white/10 cursor-pointer
                                        "
                                        style={{ color: activeTheme.muted }}
                                    >
                                        <ChevronLeft size={18} />
                                        Back to Settings
                                    </button>

                                    <div className="my-2 border-t border-white/10" />

                                    <h3
                                        className="px-3 py-2 text-sm font-semibold"
                                        style={{ color: activeTheme.muted }}
                                    >
                                        Choose Theme
                                    </h3>

                                    <div className="grid grid-cols-2 gap-2">

                                        {Object.entries(themes).map(([key, theme]) => (
                                            <button
                                                key={key}
                                                onClick={() => setThemeName(key)}
                                                aria-pressed={themeName === key}
                                                className="
                                                    flex items-center gap-2
                                                    rounded-xl border px-3 py-3
                                                    text-sm font-semibold
                                                    transition-all duration-200
                                                    hover:bg-white/5 cursor-pointer
                                                "
                                                style={{
                                                    borderColor: themeName === key
                                                        ? theme.accent
                                                        : "rgba(255,255,255,0.1)",

                                                    backgroundColor: themeName === key
                                                        ? `${theme.primary}25`
                                                        : "transparent",

                                                    color: activeTheme.text
                                                }}
                                            >
                                                <span
                                                    className="h-4 w-4 shrink-0 rounded-full"
                                                    style={{
                                                        backgroundColor: theme.accent
                                                    }}
                                                />

                                                {theme.name}
                                            </button>
                                        ))}

                                    </div>
                                </div>
                            )}

                        </div>
                    )}

                </div>

            </div>
        </section>
    );
};

export default Nav;
