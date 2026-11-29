
import Colors from "./Colors";
import { useTheme } from "../../../context/ThemeContext";

const Tab2 = () => {
    const { activeTheme } = useTheme();

    return (
        <section
            className="
                relative
                w-full
                h-[235px]
                p-4
                border
                rounded-3xl
            "
            style={{
                backgroundColor: activeTheme.surface,
                borderColor: activeTheme.accent,
                color: activeTheme.text
            }}
        >
            {/* HEADING */}
            <div className="flex items-center gap-2">
                <span
                    className="
                        shrink-0
                        px-3 py-1
                        rounded-xl
                        font-bold text-xl
                    "
                    style={{
                        backgroundColor: activeTheme.primary,
                        color: activeTheme.text
                    }}
                >
                    02
                </span>

                <p
                    className="font-wordly text-2xl font-bold tracking-wide"
                    style={{ color: activeTheme.accent }}
                >
                    Watch the colors
                </p>
            </div>

            {/* DESCRIPTION */}
            <p className="
                font-wordly text-lg
                ps-14 -mt-2 tracking-wide mb-2
            ">
                Every color gives you a clue.
            </p>

            <Colors />
        </section>
    );
};

export default Tab2;
