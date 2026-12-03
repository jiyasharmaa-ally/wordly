
import Alphabet from "./Alphabet";
import { useTheme } from "../../../context/ThemeContext";

const Tab1 = () => {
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
            <div className="flex items-center gap-3">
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
                    01
                </span>

                <p
                    className="font-wordly text-3xl font-bold tracking-wide"
                    style={{ color: activeTheme.accent }}
                >
                    Make your guess
                </p>
            </div>

            {/* DESCRIPTION */}
            <p className="
                font-wordly text-xl
                ps-16 -mt-1
            ">
                Type any valid five-letter word.
            </p>

            {/* YELLOW DECORATIVE STRIPS */}
            <div className="absolute top-[50%] lg:top-[46%] lg:right-[8%] right-[4%] w-10 h-10 lg:rotate-0 -rotate-10">
                <span className="absolute w-1.5 h-5 bg-yellow-400 rounded-full rotate-12 -top-6 left-4"></span>
                <span className="absolute w-1.5 h-5 bg-yellow-400 rounded-full rotate-45 -top-5 left-8"></span>
                <span className="absolute w-1.5 h-5 bg-yellow-400 rounded-full rotate-75 -top-1 left-10"></span>
            </div>

            {/* LETTER TILES */}
            <div className="absolute left-0 w-full">
                <Alphabet letters={["S", "T", "A", "R", "E"]} />
            </div>

        </section>
    );
};

export default Tab1;
