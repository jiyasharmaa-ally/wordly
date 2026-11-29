
import { Gamepad2 } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const Howtoplay = () => {
    const { activeTheme } = useTheme();

    return (
        <div
            className="relative"
            style={{ color: activeTheme.text }}
        >
            {/* HEADING */}
            <div
                className="
                    flex w-fit px-6 py-1 mx-auto justify-center
                    gap-3 border-2 border-transparent
                    rounded-4xl items-center
                "
                style={{
                    background: `linear-gradient(${activeTheme.background}, ${activeTheme.background}) padding-box,
                    linear-gradient(to right, ${activeTheme.accent}, ${activeTheme.secondary}) border-box`
                }}
            >
                <Gamepad2 size={40} style={{ color: activeTheme.accent }} />

                <div
                    className="
                        font-wordly uppercase font-bold text-xl
                        max-[400px]:text-lg lg:text-3xl
                    "
                    style={{ color: activeTheme.accent }}
                >
                    How To Play
                </div>
            </div>

            {/* DECORATIVE SPARKS */}
            <div className="absolute lg:block hidden w-10 h-10">
                <span className="absolute w-1.5 h-5 bg-yellow-400 rounded-full rotate-130 lg:-top-15 lg:left-110"></span>
                <span className="absolute w-1.5 h-5 bg-yellow-400 rounded-full rotate-90 -top-11 left-108"></span>
                <span className="absolute w-1.5 h-5 bg-yellow-400 rounded-full rotate-60 -top-7 left-110"></span>
            </div>
        </div>
    );
};

export default Howtoplay;
