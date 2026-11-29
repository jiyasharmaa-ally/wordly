
import React from "react";
import { useTheme } from "../../context/ThemeContext";

const RightHero = () => {
    const { activeTheme } = useTheme();

    return (
        <section
            className="w-full min-w-0 lg:mt-6 max-[376px]:hidden"
            style={{ color: activeTheme.text }}
        >
            <div className="relative w-full h-[620px]">

                {/* W TILE */}
                <div className="
                    lg:w-35 lg:h-35 w-22 h-22
                    flex items-center justify-center
                    rounded-4xl border border-green-300/60
                    bg-linear-to-br from-green-400 via-green-500 to-green-700
                    text-white text-7xl font-wordly font-bold
                    [text-shadow:0_3px_5px_rgba(0,0,0,0.25),0_0_12px_rgba(34,197,94,0.5)]
                    -rotate-12
                    shadow-[0_8px_0_#15803D,0_14px_20px_rgba(34,197,94,0.35),0_0_30px_rgba(34,197,94,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]
                    animate-float transition-transform duration-100 hover:rotate-0
                    absolute lg:top-[10%] lg:left-[10%] top-[8%] left-[15%]
                ">
                    W
                </div>

                {/* FIRST YELLOW SPARKLE */}
                <div className="relative">
                    <span className="absolute block rounded-full w-7.5 h-2.25 rotate-70 bg-yellow-400 top-11 left-7 shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]"></span>
                    <span className="absolute block rounded-full w-7.5 h-2.25 rotate-30 bg-yellow-400 top-15 left-2 shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]"></span>
                    <span className="absolute block rounded-full w-7.5 h-2.25 bg-yellow-400 rotate-0 top-21 left-2 shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]"></span>
                </div>

                {/* O TILE */}
                <div className="
                    lg:w-35 lg:h-35 w-22 h-22
                    flex items-center justify-center
                    rounded-4xl border border-indigo-300/60
                    bg-linear-to-br from-indigo-400 via-indigo-500 to-indigo-700
                    text-white text-7xl font-wordly font-bold
                    [text-shadow:0_3px_5px_rgba(0,0,0,0.25),0_0_12px_rgba(99,102,241,0.5)]
                    rotate-10
                    shadow-[0_8px_0_#3730a3,0_14px_20px_rgba(99,102,241,0.35),0_0_30px_rgba(99,102,241,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]
                    animate-float transition-transform duration-100 hover:rotate-0
                    absolute top-[2%] left-[40%]
                ">
                    O
                </div>

                {/* R TILE */}
                <div className="
                    lg:w-35 lg:h-35 w-22 h-22
                    flex items-center justify-center
                    rounded-4xl border border-yellow-300/60
                    bg-linear-to-br from-yellow-400 via-yellow-500 to-yellow-700
                    text-white text-7xl font-wordly font-bold
                    [text-shadow:0_3px_5px_rgba(0,0,0,0.3),0_0_12px_rgba(234,179,8,0.5)]
                    -rotate-10
                    shadow-[0_8px_0_#A16207,0_14px_20px_rgba(234,179,8,0.35),0_0_30px_rgba(234,179,8,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]
                    animate-float transition-transform duration-100 hover:rotate-0
                    absolute lg:top-[20%] lg:right-[8%] top-[10%] right-[15%]
                ">
                    R
                </div>

                {/* D TILE */}
                <div className="
                    lg:w-35 lg:h-35 w-22 h-22
                    flex items-center justify-center
                    rounded-4xl border border-pink-300/60
                    bg-linear-to-br from-pink-400 via-pink-500 to-pink-700
                    text-white text-7xl font-wordly font-bold
                    [text-shadow:0_3px_5px_rgba(0,0,0,0.25),0_0_12px_rgba(244,114,182,0.5)]
                    -rotate-20
                    shadow-[0_8px_0_#BE185D,0_14px_20px_rgba(244,114,182,0.35),0_0_30px_rgba(244,114,182,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]
                    animate-float transition-transform duration-100 hover:rotate-0
                    absolute lg:bottom-[35%] lg:left-[2%] bottom-[58%] left-[15%]
                ">
                    D
                </div>

                {/* L TILE */}
                <div className="
                    lg:w-35 lg:h-35 w-22 h-22
                    flex items-center justify-center
                    rounded-4xl border border-blue-300/60
                    bg-linear-to-br from-blue-400 via-blue-500 to-blue-700
                    text-white text-7xl font-wordly font-bold
                    [text-shadow:0_3px_5px_rgba(0,0,0,0.25),0_0_12px_rgba(59,130,246,0.5)]
                    rotate-20
                    shadow-[0_8px_0_#1D4ED8,0_14px_20px_rgba(59,130,246,0.35),0_0_30px_rgba(59,130,246,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]
                    animate-float transition-transform duration-100 hover:rotate-0
                    absolute lg:bottom-[35%] lg:left-[35%] bottom-[50%] left-[40%]
                ">
                    L
                </div>

                {/* Y TILE */}
                <div className="
                    lg:w-35 lg:h-35 w-22 h-22
                    flex items-center justify-center
                    rounded-4xl border border-rose-300/60
                    bg-linear-to-br from-rose-400 via-rose-500 to-rose-700
                    text-white text-7xl font-wordly font-bold
                    [text-shadow:0_3px_5px_rgba(0,0,0,0.25),0_0_12px_rgba(244,63,140,0.5)]
                    rotate-10
                    shadow-[0_8px_0_#9F1239,0_14px_20px_rgba(244,63,140,0.35),0_0_30px_rgba(244,63,140,0.2),inset_0_3px_8px_rgba(255,255,255,0.45),inset_0_-8px_12px_rgba(0,0,0,0.2)]
                    animate-float transition-transform duration-100 hover:rotate-0
                    absolute lg:bottom-[25%] lg:right-[9%] bottom-[55%] right-[15%]
                ">
                    Y
                </div>

                {/* SECOND YELLOW SPARKLE */}
                <div className="absolute bottom-[2%] right-[8%]">
                    <div className="relative w-20 h-20">
                        <span className="absolute block rounded-full w-7.5 h-2.25 lg:rotate-150 rotate-120 bg-yellow-400 lg:bottom-72 lg:-right-6 bottom-106 right-4 shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]"></span>
                        <span className="absolute block rounded-full w-7.5 h-2.25 lg:rotate-120 rotate-150 bg-yellow-400 lg:-top-58 lg:-right-2 -top-84 -right-1 shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]"></span>
                        <span className="absolute block rounded-full w-7.5 h-2.25 bg-yellow-400 rotate-0 lg:bottom-67 lg:left-21 bottom-95 left-15 shadow-[0_0_8px_rgba(250,204,21,0.9),0_0_20px_rgba(250,204,21,0.5)]"></span>
                    </div>
                </div>

                {/* PURPLE SPARKLES */}
                <div className="relative">
                    <img
                        src="/images/star.png"
                        className="absolute w-10 h-10 top-5 lg:right-15 right-28 drop-shadow-[0_0_8px_rgba(168,85,247,0.9)] animate-sparkle"
                        alt=""
                    />

                    <img
                        src="/images/star.png"
                        className="absolute w-10 h-10 lg:-bottom-120 lg:left-30 -bottom-80 left-28 drop-shadow-[0_0_8px_rgba(168,85,247,0.9)] animate-sparkle"
                        alt=""
                    />
                </div>

            </div>
        </section>
    );
};

export default RightHero;
