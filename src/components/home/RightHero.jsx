
import React from "react";
import { useTheme } from "../../context/ThemeContext";
import LetterTile from "./LetterTile";

const RightHero = () => {
    const { activeTheme } = useTheme();

    const tiles = [
        {
            letter: "W",
            color: "border-green-300/60 bg-linear-to-br from-green-400 via-green-500 to-green-700",
            position: "top-[8%] left-[15%] lg:top-[10%] lg:left-[10%]",
            rotation: "-rotate-12",
            shadow: "shadow-[0_8px_0_#15803D,0_14px_20px_rgba(34,197,94,0.35),0_0_30px_rgba(34,197,94,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]",
        },
        {
            letter: "O",
            color: "border-indigo-300/60 bg-linear-to-br from-indigo-400 via-indigo-500 to-indigo-700",
            position: "top-[2%] left-[40%]",
            rotation: "rotate-10",
            shadow: "shadow-[0_8px_0_#3730a3,0_14px_20px_rgba(99,102,241,0.35),0_0_30px_rgba(99,102,241,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]",
        },
        {
            letter: "R",
            color: "border-yellow-300/60 bg-linear-to-br from-yellow-400 via-yellow-500 to-yellow-700",
            position: "top-[10%] right-[15%] lg:top-[20%] lg:right-[8%]",
            rotation: "-rotate-10",
            shadow: "shadow-[0_8px_0_#A16207,0_14px_20px_rgba(234,179,8,0.35),0_0_30px_rgba(234,179,8,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]",
        },
        {
            letter: "D",
            color: "border-pink-300/60 bg-linear-to-br from-pink-400 via-pink-500 to-pink-700",
            position: "bottom-[62%] left-[15%] md:bottom-[58%] lg:bottom-[40%] lg:left-[2%]",
            rotation: "-rotate-20",
            shadow: "shadow-[0_8px_0_#BE185D,0_14px_20px_rgba(244,114,182,0.35),0_0_30px_rgba(244,114,182,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]",
        },
        {
            letter: "L",
            color: "border-blue-300/60 bg-linear-to-br from-blue-400 via-blue-500 to-blue-700",
            position: "bottom-[56%] left-[40%] md:bottom-[50%] lg:bottom-[45%] lg:left-[35%]",
            rotation: "rotate-20",
            shadow: "shadow-[0_8px_0_#1D4ED8,0_14px_20px_rgba(59,130,246,0.35),0_0_30px_rgba(59,130,246,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]",
        },
        {
            letter: "Y",
            color: "border-rose-300/60 bg-linear-to-br from-rose-400 via-rose-500 to-rose-700",
            position: "bottom-[59%] right-[15%] md:bottom-[55%] lg:bottom-[30%] lg:right-[9%]",
            rotation: "rotate-10",
            shadow: "shadow-[0_8px_0_#9F1239,0_14px_20px_rgba(244,63,140,0.35),0_0_30px_rgba(244,63,140,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]",
        },
    ];

    return (
        <section
            className="w-full min-w-0 lg:mt-6"
            style={{ color: activeTheme.text }}
        >
            <div className="
                relative w-full h-[620px]
                md:h-[680px]
            ">

                {/* LETTER TILES */}
                {tiles.map((tile) => (
                    <LetterTile
                        key={tile.letter}
                        letter={tile.letter}
                        color={tile.color}
                        position={tile.position}
                        rotation={tile.rotation}
                        shadow={tile.shadow}
                    />
                ))}

                {/* FIRST YELLOW SPARKLE */}
                <div className="relative pointer-events-none">
                    <span className="
                        absolute block rounded-full lg:w-7.5 lg:h-2.25 w-6 h-[4.6px]
                        rotate-70 bg-yellow-400 top-11 left-7
                        shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]
                    "></span>

                    <span className="
                        absolute block rounded-full lg:w-7.5 lg:h-2.25 w-6 h-[4.6px]
                        rotate-30 bg-yellow-400 top-15 left-2
                        shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]
                    "></span>

                    <span className="
                        absolute block rounded-full lg:w-7.5 lg:h-2.25 w-6 h-[4.6px]
                        bg-yellow-400 rotate-0 top-21 left-2
                        shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]
                    "></span>
                </div>

                {/* SECOND YELLOW SPARKLE */}
                <div className="absolute lg:bottom-[10%] lg:right-[8%] bottom-[7%] right-[5%] pointer-events-none">
                    <div className="relative w-20 h-20">

                        <span className="
                            absolute block rounded-full lg:w-7.5 lg:h-2.25 w-6 h-[4.6px]
                            lg:rotate-150 rotate-120 bg-yellow-400
                            lg:bottom-72 lg:-right-6 bottom-106 right-4
                            shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]
                        "></span>

                        <span className="
                            absolute block rounded-full lg:w-7.5 lg:h-2.25 w-6 h-[4.6px]
                            lg:rotate-120 rotate-150 bg-yellow-400
                            lg:-top-58 lg:-right-2 -top-84 -right-1
                            shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]
                        "></span>

                        <span className="
                            absolute block rounded-full lg:w-7.5 lg:h-2.25 w-6 h-[4.6px]
                            bg-yellow-400 lg:rotate-0 rotate-10
                            lg:bottom-67 lg:left-21 bottom-96 left-15
                            shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]
                        "></span>

                    </div>
                </div>

                {/* PURPLE SPARKLES */}
                <div className="relative pointer-events-none">

                    <img
                        src="/images/star.png"
                        className="
                            absolute lg:w-10 lg:h-10 w-7 h-7 top-5
                            lg:right-15 right-28
                            drop-shadow-[0_0_8px_rgba(168,85,247,0.9)]
                            animate-sparkle
                        "
                        alt=""
                    />

                    <img
                        src="/images/star.png"
                        className="
                            absolute lg:w-10 lg:h-10 w-7 h-7
                            lg:-bottom-110 lg:left-40
                            -bottom-65 left-5
                            drop-shadow-[0_0_8px_rgba(168,85,247,0.9)]
                            animate-sparkle
                        "
                        alt=""
                    />

                </div>

            </div>
        </section>
    );
};

export default RightHero;
