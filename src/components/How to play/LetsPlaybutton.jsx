
import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const LetsPlaybutton = () => {
    const { activeTheme } = useTheme();

    return (
        <div className="flex justify-center items-center py-6">
            <div className="relative">

                {/* YELLOW DECORATIVE SPARKS */}
                <div className="absolute bottom-[2%] right-[8%] lg:block hidden">
                    <div className="relative w-20 h-20">
                        <span className="absolute block rounded-full w-5 h-1 lg:rotate-60 rotate-120 bg-yellow-400 lg:bottom-15 lg:right-56 bottom-106 right-4"></span>

                        <span className="absolute block rounded-full w-5 h-1 lg:rotate-34 rotate-150 bg-yellow-400 lg:top-6 lg:right-59 -top-84 -right-1"></span>

                        <span className="absolute block rounded-full w-5 h-1 bg-yellow-400 rotate-10 lg:bottom-9.5 lg:-left-45 bottom-95 left-15"></span>
                    </div>
                </div>

                {/* MAIN BUTTON */}
                <Link
                    to="/play"
                    className="
                        relative
                        flex items-center justify-center gap-5
                        px-6 py-2
                        rounded-full
                        border
                        hover:scale-105
                        active:scale-95
                        transition-transform duration-200
                        play-glow cursor-pointer
                    "
                    style={{
                        background: `linear-gradient(to bottom, ${activeTheme.accent}, ${activeTheme.primary}, ${activeTheme.background})`,
                        borderColor: activeTheme.accent,
                        boxShadow: `
                            0 5px 0 ${activeTheme.background},
                            0 0 15px ${activeTheme.border},
                            0 0 35px ${activeTheme.border},
                            inset 0 3px 5px rgba(255,255,255,0.4)
                        `
                    }}
                >
                    <Play
                        size={40}
                        strokeWidth={3}
                        fill="white"
                        className="text-white drop-shadow-[0_3px_3px_rgba(0,0,0,0.3)]"
                    />

                    <span className="
                        text-white text-2xl font-extrabold
                        tracking-wide
                        drop-shadow-[0_3px_3px_rgba(50,0,100,0.5)]
                    ">
                        LET'S PLAY!
                    </span>
                </Link>

                {/* RIGHT PURPLE SPARKLE */}
                <span className="absolute animate-sparkle -right-12 top-4 text-3xl sparkle-right"
                    style={{ color: activeTheme.accent }}>
                    ✦
                </span>

            </div>
        </div>
    );
};

export default LetsPlaybutton;
