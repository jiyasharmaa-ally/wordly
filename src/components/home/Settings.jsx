
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Settings as SettingsIcon,
    ChartNoAxesColumn,
    Gamepad2,
    Palette,
    ChevronRight,
    ChevronLeft,
    Volume2,
    CalendarDays,
    Sparkles,
    X
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

const Settings = ({ isOpen, onClose }) => {

    const [activeMenu, setActiveMenu] = useState("settings");

    const {
        themeName,
        setThemeName,
        themes,
        activeTheme
    } = useTheme();

    // Reset menu whenever modal opens
    useEffect(() => {
        if (isOpen) {
            setActiveMenu("settings");
        }
    }, [isOpen]);

    // Close modal with Escape key
    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, onClose]);

    // Prevent background scrolling
    useEffect(() => {
        if (!isOpen) return;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const comingSoonStyle = {
        backgroundColor: `${activeTheme.primary}20`,
        borderColor: `${activeTheme.accent}50`,
        color: activeTheme.muted
    };

    const closeSettings = () => {
        setActiveMenu("settings");
        onClose();
    };

    return (
        <div
            className="
                fixed inset-0 z-[100]
                flex items-center justify-center
                bg-black/60 backdrop-blur-md
                p-4
                animate-overlay
            "
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    closeSettings();
                }
            }}
        >

            {/* SETTINGS MODAL */}
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="settings-title"
                className="
                    relative w-full max-w-md
                    max-h-[85vh] overflow-y-auto
                    rounded-3xl border p-5 sm:p-6
                    shadow-2xl
                    animate-overlay
                "
                style={{
                    backgroundColor: activeTheme.surface,
                    borderColor: activeTheme.accent,
                    boxShadow: `0 0 35px ${activeTheme.accent}35`
                }}
                onMouseDown={(event) => event.stopPropagation()}
            >

                {/* CLOSE BUTTON */}
                <button
                    type="button"
                    onClick={closeSettings}
                    aria-label="Close settings"
                    className="
                        absolute right-4 top-4
                        flex h-9 w-9 items-center justify-center
                        rounded-xl border
                        transition-all duration-200
                        hover:rotate-90 hover:brightness-125
                    "
                    style={{
                        borderColor: activeTheme.border,
                        backgroundColor: `${activeTheme.primary}25`,
                        color: activeTheme.text
                    }}
                >
                    <X size={20} />
                </button>

                {/* MAIN SETTINGS MENU */}
                {activeMenu === "settings" && (
                    <div className="space-y-3">

                        {/* HEADER */}
                        <div className="flex items-center gap-3 px-1 py-2">
                            <SettingsIcon
                                size={26}
                                style={{ color: activeTheme.accent }}
                            />

                            <h2
                                id="settings-title"
                                className="font-wordly text-3xl"
                                style={{ color: activeTheme.text }}
                            >
                                Settings
                            </h2>
                        </div>

                        <div
                            className="border-t"
                            style={{
                                borderColor: `${activeTheme.border}80`
                            }}
                        />

                        {/* HOW TO PLAY - MOBILE ONLY */}
<Link
    to="/how-to-play"
    onClick={closeSettings}
    className="
        lg:hidden
        flex w-full items-center gap-3
        rounded-xl border p-3
        transition-all duration-200
        hover:brightness-110
    "
    style={{
        borderColor: `${activeTheme.accent}60`,
        backgroundColor: `${activeTheme.primary}20`,
        color: activeTheme.text
    }}
>
    <span
        className="
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl
        "
        style={{
            backgroundColor: `${activeTheme.accent}30`
        }}
    >
        <Gamepad2
            size={23}
            style={{ color: activeTheme.accent }}
        />
    </span>

    <span className="min-w-0 flex-1">
        <span className="block font-wordly text-xl">
            How To Play
        </span>

        <span
            className="block text-xs"
            style={{ color: activeTheme.muted }}
        >
            Learn the rules and gameplay
        </span>
    </span>

    <ChevronRight
        size={21}
        style={{ color: activeTheme.accent }}
    />
</Link>

                        {/* STATISTICS - MOBILE ONLY */}
                        <Link
                            to="/stats"
                            onClick={closeSettings}
                            className="
                                lg:hidden
                                flex w-full items-center gap-3
                                rounded-xl border p-3
                                transition-all duration-200
                                hover:brightness-110
                            "
                            style={{
                                borderColor: `${activeTheme.accent}60`,
                                backgroundColor: `${activeTheme.primary}20`,
                                color: activeTheme.text
                            }}
                        >
                            <span
                                className="
                                    flex h-11 w-11 shrink-0
                                    items-center justify-center
                                    rounded-xl
                                "
                                style={{
                                    backgroundColor: `${activeTheme.accent}30`
                                }}
                            >
                                <ChartNoAxesColumn
                                    size={23}
                                    style={{ color: activeTheme.accent }}
                                />
                            </span>

                            <span className="min-w-0 flex-1">
                                <span className="block font-wordly text-xl">
                                    Statistics
                                </span>

                                <span
                                    className="block text-xs"
                                    style={{ color: activeTheme.muted }}
                                >
                                    View your game performance
                                </span>
                            </span>

                            <ChevronRight
                                size={21}
                                style={{ color: activeTheme.accent }}
                            />
                        </Link>

                        {/* THEMES */}
                        <button
                            type="button"
                            onClick={() => setActiveMenu("themes")}
                            className="
                                flex w-full items-center gap-3
                                rounded-xl border p-3
                                text-left cursor-pointer
                                transition-all duration-200
                                hover:brightness-110
                            "
                            style={{
                                borderColor: `${activeTheme.accent}60`,
                                backgroundColor: `${activeTheme.primary}20`,
                                color: activeTheme.text
                            }}
                        >
                            <span
                                className="
                                    flex h-11 w-11 shrink-0
                                    items-center justify-center
                                    rounded-xl
                                "
                                style={{
                                    backgroundColor: `${activeTheme.accent}30`
                                }}
                            >
                                <Palette
                                    size={23}
                                    style={{ color: activeTheme.accent }}
                                />
                            </span>

                            <span className="min-w-0 flex-1">
                                <span className="block font-wordly text-xl">
                                    Themes
                                </span>

                                <span
                                    className="block text-xs"
                                    style={{ color: activeTheme.muted }}
                                >
                                    Change the look and feel
                                </span>
                            </span>

                            <ChevronRight
                                size={21}
                                style={{ color: activeTheme.accent }}
                            />
                        </button>

                        {/* DIVIDER */}
                        <div
                            className="border-t"
                            style={{
                                borderColor: `${activeTheme.border}80`
                            }}
                        />

                        {/* SOUND - COMING SOON */}
                        <button
                            type="button"
                            disabled
                            className="
                                flex w-full items-center gap-3
                                rounded-xl border p-3
                                text-left opacity-80
                                cursor-not-allowed
                            "
                            style={comingSoonStyle}
                        >
                            <span
                                className="
                                    flex h-11 w-11 shrink-0
                                    items-center justify-center
                                    rounded-xl
                                "
                                style={{
                                    backgroundColor: `${activeTheme.accent}25`
                                }}
                            >
                                <Volume2
                                    size={23}
                                    style={{ color: activeTheme.accent }}
                                />
                            </span>

                            <span className="min-w-0 flex-1">
                                <span
                                    className="block font-wordly text-xl"
                                    style={{ color: activeTheme.text }}
                                >
                                    Sound
                                </span>

                                <span
                                    className="block text-xs"
                                    style={{ color: activeTheme.muted }}
                                >
                                    Game sound effects
                                </span>
                            </span>

                            <span
                                className="
                                    shrink-0 rounded-full border
                                    px-2 py-1 text-[10px] font-semibold
                                "
                                style={comingSoonStyle}
                            >
                                Coming Soon
                            </span>
                        </button>

                        {/* DAILY PUZZLE - COMING SOON */}
                        <button
                            type="button"
                            disabled
                            className="
                                flex w-full items-center gap-3
                                rounded-xl border p-3
                                text-left opacity-80
                                cursor-not-allowed
                            "
                            style={comingSoonStyle}
                        >
                            <span
                                className="
                                    flex h-11 w-11 shrink-0
                                    items-center justify-center
                                    rounded-xl
                                "
                                style={{
                                    backgroundColor: `${activeTheme.accent}25`
                                }}
                            >
                                <CalendarDays
                                    size={23}
                                    style={{ color: activeTheme.accent }}
                                />
                            </span>

                            <span className="min-w-0 flex-1">
                                <span
                                    className="block font-wordly text-xl"
                                    style={{ color: activeTheme.text }}
                                >
                                    Daily Puzzle
                                </span>

                                <span
                                    className="block text-xs"
                                    style={{ color: activeTheme.muted }}
                                >
                                    A new word every day
                                </span>
                            </span>

                            <span
                                className="
                                    shrink-0 rounded-full border
                                    px-2 py-1 text-[10px] font-semibold
                                "
                                style={comingSoonStyle}
                            >
                                Coming Soon
                            </span>
                        </button>

                    </div>
                )}

                {/* THEMES SUBMENU */}
                {activeMenu === "themes" && (
                    <div>

                        {/* BACK BUTTON */}
                        <button
                            type="button"
                            onClick={() => setActiveMenu("settings")}
                            className="
                                flex items-center gap-2
                                rounded-lg px-2 py-2
                                text-sm font-semibold
                                transition-all hover:bg-white/10
                                cursor-pointer
                            "
                            style={{ color: activeTheme.muted }}
                        >
                            <ChevronLeft size={18} />
                            Back to Settings
                        </button>

                        <div
                            className="my-3 border-t"
                            style={{
                                borderColor: `${activeTheme.border}80`
                            }}
                        />

                        {/* THEME HEADER */}
                        <div className="flex items-center gap-2 px-2 py-2">
                            <Palette
                                size={22}
                                style={{ color: activeTheme.accent }}
                            />

                            <h3
                                className="font-wordly text-2xl"
                                style={{ color: activeTheme.text }}
                            >
                                Choose Theme
                            </h3>
                        </div>

                        {/* THEME OPTIONS */}
                        <div className="grid grid-cols-2 gap-3">

                            {Object.entries(themes).map(([key, theme]) => (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => setThemeName(key)}
                                    aria-pressed={themeName === key}
                                    className="
                                        flex items-center gap-2
                                        rounded-xl border px-3 py-3
                                        text-sm font-semibold
                                        transition-all duration-200
                                        hover:brightness-125
                                        cursor-pointer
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
                                        className="
                                            h-4 w-4 shrink-0
                                            rounded-full
                                        "
                                        style={{
                                            backgroundColor: theme.accent
                                        }}
                                    />

                                    {theme.name}

                                    {themeName === key && (
                                        <Sparkles
                                            size={14}
                                            style={{ color: theme.accent }}
                                        />
                                    )}
                                </button>
                            ))}

                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Settings;
