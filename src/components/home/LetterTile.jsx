
const LetterTile = ({
    letter,
    color,
    position,
    rotation,
    shadow,
}) => {
    return (
        <div
            className={`
                absolute
                w-20 h-20
                md:w-24 md:h-24
                lg:w-28 lg:h-28
                xl:w-35 xl:h-35

                flex items-center justify-center
                rounded-4xl border

                text-white text-5xl
                md:text-6xl
                xl:text-7xl

                font-wordly font-bold
                [text-shadow:0_3px_5px_rgba(0,0,0,0.25)]

                animate-float
                transition-transform duration-100
                hover:rotate-0

                ${color}
                ${position}
                ${rotation}
                ${shadow}
            `}
        >
            {letter}
        </div>
    );
};

export default LetterTile;
