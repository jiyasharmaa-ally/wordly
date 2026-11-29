
import { useTheme } from "../../../context/ThemeContext";

const Block = ({ letter }) => {
    const { activeTheme } = useTheme();

    return (
        <div
            className="
                shrink-0 w-14 h-14 sm:w-12 sm:h-12 lg:w-14 lg:h-14
                flex items-center justify-center
                rounded-xl
                border
                text-white text-4xl font-wordly font-bold
                shadow-[0_4px_8px_rgba(0,0,0,0.4),inset_0_2px_5px_rgba(255,255,255,0.4)]
            "
            style={{
                background: `linear-gradient(to bottom right, ${activeTheme.accent}, ${activeTheme.primary}, ${activeTheme.surface})`,
                borderColor: activeTheme.accent
            }}
        >
            {letter}
        </div>
    );
};

export default Block;
