
import { CornerDownLeft, Delete } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

const Keyboard = ({
    addLetter,
    removeLetter,
    submitGuess,
    keyboardColors,
    isChecking,
    isWordLoading
}) => {
    const { activeTheme } = useTheme();

    const firstRow = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
    const secondRow = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];

    const keyColorClasses = {
        green: "bg-green-600 border-green-500",
        yellow: "bg-yellow-500 border-yellow-400",
        gray: "bg-gray-600 border-gray-500"
    };

    const thirdRow = [
        { label: "ENTER", icon: CornerDownLeft },
        ...["Z", "X", "C", "V", "B", "N", "M"].map(label => ({ label })),
        { label: "BACKSPACE", icon: Delete }
    ];

    const normalKey = `
        flex items-center justify-center
        flex-1 min-w-0 max-w-[64px]
        aspect-square rounded-xl border
        text-white font-wordly text-base sm:text-lg lg:text-2xl
        transition-all duration-200 cursor-pointer
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
    `;

    const specialKey = `
        flex items-center justify-center
        flex-[1.5] min-w-0 max-w-[88px]
        aspect-square rounded-xl border
        text-white
        transition-all duration-200 cursor-pointer
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
    `;

    const normalKeyStyle = {
        background: `linear-gradient(to bottom, ${activeTheme.surface}, ${activeTheme.background})`,
        borderColor: activeTheme.accent,
        boxShadow: `inset 0 1px 5px rgba(255,255,255,0.08), 0 0 10px ${activeTheme.border}`
    };

    const specialKeyStyle = {
        background: `linear-gradient(to bottom, ${activeTheme.primary}, ${activeTheme.surface})`,
        borderColor: activeTheme.accent,
        boxShadow: `inset 0 1px 5px rgba(255,255,255,0.1), 0 0 14px ${activeTheme.border}`
    };

    const rowStyle = "flex w-full justify-center gap-1 sm:gap-1.5 lg:gap-2";

    const getKeyStyle = (color, isSpecial = false) => {
        if (color) return {};

        return isSpecial ? specialKeyStyle : normalKeyStyle;
    };

    return (
        <div className="w-full min-w-0 flex flex-col items-center gap-2.5 lg:mt-0 mt-12">

            {/* ROW 1 */}
            <div className={rowStyle}>
                {firstRow.map(key => {
                    const color = keyboardColors[key];

                    return (
                        <button
                            key={key}
                            onClick={() => addLetter(key)}
                            disabled={isChecking || isWordLoading}
                            style={getKeyStyle(color)}
                            className={`
                                ${normalKey}
                                ${color ? keyColorClasses[color] : ""}
                            `}
                        >
                            {key}
                        </button>
                    );
                })}
            </div>

            {/* ROW 2 */}
            <div className={`${rowStyle} max-w-[90%]`}>
                {secondRow.map(key => {
                    const color = keyboardColors[key];

                    return (
                        <button
                            key={key}
                            onClick={() => addLetter(key)}
                            disabled={isChecking || isWordLoading}
                            style={getKeyStyle(color)}
                            className={`
                                ${normalKey}
                                ${color ? keyColorClasses[color] : ""}
                            `}
                        >
                            {key}
                        </button>
                    );
                })}
            </div>

            {/* ROW 3 */}
            <div className={rowStyle}>
                {thirdRow.map(key => {
                    const Icon = key.icon;
                    const color = keyboardColors[key.label];

                    const isSpecial = Boolean(key.icon);

                    return (
                        <button
                            key={key.label}
                            disabled={isChecking || isWordLoading}
                            onClick={() => {
                                if (key.label === "ENTER") {
                                    submitGuess();
                                } else if (key.label === "BACKSPACE") {
                                    removeLetter();
                                } else {
                                    addLetter(key.label);
                                }
                            }}
                            aria-label={key.label}
                            style={getKeyStyle(color, isSpecial)}
                            className={`
                                ${isSpecial ? specialKey : normalKey}
                                ${color ? keyColorClasses[color] : ""}
                            `}
                        >
                            {Icon ? (
                                <Icon size={22} strokeWidth={2.2} />
                            ) : (
                                key.label
                            )}
                        </button>
                    );
                })}
            </div>

        </div>
    );
};

export default Keyboard;
