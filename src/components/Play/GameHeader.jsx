
import { Link } from "react-router-dom";
import {
    Calendar,
    Lightbulb,
    ChartColumnBig,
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
            className="flex justify-center px-4"
            style={{ color: activeTheme.text }}
        >
            <div className="flex items-center justify-center gap-5 lg:gap-10 flex-wrap">

                {/* DAILY WORD */}
                <div
                    className="
                        flex items-center justify-center gap-3
                        h-[58px] px-7 rounded-full border
                    "
                    style={controlStyle}
                >
                    <Calendar size={25} />

                    <span className="font-wordly text-2xl tracking-wide">
                        Daily Word
                    </span>
                </div>

                {/* ATTEMPTS */}
                <div
                    className="
                        flex items-center justify-center
                        h-[58px] px-8 rounded-full border
                    "
                    style={controlStyle}
                >
                    <span className="text-2xl font-wordly tracking-wide">
                        Attempt {currentRow + 1} / 6
                    </span>
                </div>

                {/* HINT */}
                <button
                    onClick={getHint}
                    disabled={hintUsed}
                    aria-label="Get a hint"
                    className={`
                        flex items-center justify-center
                        w-[60px] h-[58px]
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
                    <Lightbulb size={28} />
                </button>

                {/* RESET */}
                <button
                    onClick={resetGame}
                    aria-label="Restart game"
                    className="
                        flex items-center justify-center
                        w-[60px] h-[58px]
                        border rounded-full cursor-pointer
                        transition-all duration-200
                        hover:scale-105 hover:rotate-[-45deg]
                    "
                    style={controlStyle}
                >
                    <RotateCcw size={28} />
                </button>

                {/* STATS */}
                <Link
                    to="/stats"
                    aria-label="View statistics"
                    className="
                        flex items-center justify-center
                        w-[60px] h-[58px]
                        border rounded-full
                        transition-all duration-200
                        hover:scale-105
                    "
                    style={controlStyle}
                >
                    <ChartColumnBig size={28} />
                </Link>

            </div>
        </section>
    );
};

export default GameHeader;
