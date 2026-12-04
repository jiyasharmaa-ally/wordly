
import {
    Calendar,
    Lightbulb,
    RotateCcw
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

const GameHeader = ({ resetGame, currentRow, getHint, hintUsed }) => {
    const { activeTheme } = useTheme();

    const controlStyle = {
        borderColor: activeTheme.accent,
        backgroundColor: `${activeTheme.primary}15`,
        boxShadow: `inset 0 0 12px ${activeTheme.border}, 0 0 12px ${activeTheme.border}`
    };

    return (
        <section
            className="flex justify-center px-2 sm:px-4"
            style={{ color: activeTheme.text }}
        >
            <div className="
                grid grid-cols-2 place-items-center
                gap-x-3 gap-y-3
                lg:flex lg:items-center lg:justify-center lg:gap-10
            ">

                {/* DAILY WORD */}
                <div
                    className="
                        flex items-center justify-center gap-2
                        w-full lg:w-auto
                        h-12 sm:h-[58px]
                        px-3 sm:px-7
                        rounded-full border
                    "
                    style={controlStyle}
                >
                    <Calendar size={22} />

                    <span className="
                        font-wordly text-lg sm:text-xl lg:text-2xl
                        tracking-wide whitespace-nowrap
                    ">
                        Daily Word
                    </span>
                </div>

                {/* ATTEMPTS */}
                <div
                    className="
                        flex items-center justify-center
                        w-full lg:w-auto
                        h-12 sm:h-[58px]
                        px-3 sm:px-8
                        rounded-full border
                    "
                    style={controlStyle}
                >
                    <span className="
                        text-lg sm:text-xl lg:text-2xl
                        font-wordly tracking-wide whitespace-nowrap
                    ">
                        Attempt {currentRow + 1} / 6
                    </span>
                </div>

                {/* HINT + RESET GROUP */}
                <div className="
    col-span-2
    flex items-center justify-center gap-4
    lg:contents
">

                    {/* HINT */}
                    <button
                        onClick={getHint}
                        disabled={hintUsed}
                        aria-label="Get a hint"
                        className={`
            flex items-center justify-center
            w-12 h-12 sm:w-[60px] sm:h-[58px]
            border rounded-full
            transition-all duration-200
            ${hintUsed
                                ? "opacity-40 cursor-not-allowed"
                                : "cursor-pointer hover:scale-105"
                            }
        `}
                        style={{
                            ...controlStyle,
                            color: "#FACC15"
                        }}
                    >
                        <Lightbulb size={24} />
                    </button>

                    {/* RESET */}
                    <button
                        onClick={resetGame}
                        aria-label="Restart game"
                        className="
            flex items-center justify-center
            w-12 h-12 sm:w-[60px] sm:h-[58px]
            border rounded-full cursor-pointer
            transition-all duration-200
            hover:scale-105 hover:rotate-[-45deg]
        "
                        style={controlStyle}
                    >
                        <RotateCcw size={24} />
                    </button>

                </div>

            </div>
        </section>
    );
};

export default GameHeader;
