
import Number from "./Number";
import { useTheme } from "../../../context/ThemeContext";

const Tab3 = () => {
    const { activeTheme } = useTheme();

    return (
        <section
            className="
                relative
                w-full
                lg:h-[235px] h-[200px]
                p-5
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
            <div className="flex gap-3">
                <span
                    className="
                        shrink-0
                        px-3 py-1
                        rounded-2xl
                        font-bold text-2xl
                    "
                    style={{
                        backgroundColor: activeTheme.primary,
                        color: activeTheme.text
                    }}
                >
                    03
                </span>

                <p
                    className="font-wordly text-3xl font-bold tracking-wide"
                    style={{ color: activeTheme.accent }}
                >
                    You have 6 attempts!
                </p>
            </div>

            <Number numbers={["1", "2", "3", "4", "5", "6"]} />

            <p className="
                font-wordly lg:text-2xl text-xl
                lg:mt-0 mt-2 text-center px-5
            ">
                Can you solve it before your guesses run out?
            </p>

        </section>
    );
};

export default Tab3;
