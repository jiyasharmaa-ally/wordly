
import { useTheme } from "../../../context/ThemeContext";

const Tiles = ({ num }) => {
    const { activeTheme } = useTheme();

    return (
        <div
            className="
                shrink-0 w-12 h-12 sm:w-12 sm:h-12 lg:w-13 lg:h-13
                flex items-center justify-center
                rounded-xl border
                text-white text-4xl font-wordly font-bold
                shadow-[0_4px_8px_rgba(0,0,0,0.4),inset_0_2px_5px_rgba(255,255,255,0.4)]
            "
            style={{
                background: `linear-gradient(to bottom right, ${activeTheme.accent}, ${activeTheme.primary}, ${activeTheme.surface})`,
                borderColor: activeTheme.accent
            }}
        >
            {num}
            <div className="absolute top-[38%] lg:right-[1%] right-[2%] -rotate-20 w-10 h-10">
                <span className="absolute w-1 h-4 bg-yellow-400 rounded-full rotate-12 -top-6 left-4"></span>
                <span className="absolute w-1 h-4 bg-yellow-400 rounded-full rotate-45 -top-5 left-8"></span>
                <span className="absolute w-1 h-4 bg-yellow-400 rounded-full rotate-75 -top-1 left-10"></span>
            </div>
        </div>
    );
};

export default Tiles;
