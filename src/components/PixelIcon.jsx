import React from "react";

// Palette keys used in the sprite strings below.
const colors = {
    k: "#2b1d14", // ink
    b: "#5a3a22", // bark
    w: "#8b5a2b", // wood
    h: "#d9a441", // honey
    c: "#f4e4c1", // cream
    p: "#fff6e0", // paper
    m: "#4f7a3a", // moss
    l: "#8cb04a", // leaf
    e: "#e0703a", // ember
    r: "#b8434a", // berry
    g: "#8a8f98", // iron
};

// 10x10 sprites, one character per pixel ("." = transparent).
const sprites = {
    cabin: [
        "....rr....",
        "...rrrr.k.",
        "..rrrrrrk.",
        ".rrrrrrrr.",
        "rrrrrrrrrr",
        ".wwwwwwww.",
        ".whhwwkkw.",
        ".whhwwkkw.",
        ".wwwwwkkw.",
        "mmmmmmmmmm",
    ],
    hammer: [
        "..........",
        ".kkkkkk...",
        ".kggggk...",
        ".kggggkk..",
        ".kkkkkkb..",
        "....kb....",
        "...kb.....",
        "..kb......",
        ".kb.......",
        "..........",
    ],
    scroll: [
        ".kkkkkkkk.",
        "kcwwwwwwck",
        ".kppppppk.",
        ".kpkkkkpk.",
        ".kppppppk.",
        ".kpkkkppk.",
        ".kppppppk.",
        ".kpkkkkpk.",
        "kcwwwwwwck",
        ".kkkkkkkk.",
    ],
    chest: [
        "..........",
        ".kkkkkkkk.",
        "kwwwwwwwwk",
        "kbbbbbbbbk",
        "kkkkhhkkkk",
        "kwwwhhwwwk",
        "kwwwkkwwwk",
        "kwwwwwwwwk",
        "kkkkkkkkkk",
        "..........",
    ],
    letter: [
        "..........",
        "kkkkkkkkkk",
        "kckppppkck",
        "kpckppkcpk",
        "kppckkcppk",
        "kpppcrpppk",
        "kpppprpppk",
        "kppppppppk",
        "kkkkkkkkkk",
        "..........",
    ],
    map: [
        "..........",
        "kkkkkkkkkk",
        "kcclllccck",
        "kclllmlcck",
        "kccllccrck",
        "kcccccrcck",
        "kcllcrccck",
        "kllllcccck",
        "kkkkkkkkkk",
        "..........",
    ],
    book: [
        "..........",
        ".kkkkkkkk.",
        "kekppppppk",
        "kekpkkkkpk",
        "kekppppppk",
        "kekpkkkppk",
        "kekppppppk",
        "kekkkkkkkk",
        ".kkkkkkkk.",
        "..........",
    ],
};

const PixelIcon = ({ name, className = "" }) => {
    const rows = sprites[name];
    if (!rows) return null;
    return (
        <svg
            className={className}
            viewBox="0 0 10 10"
            shapeRendering="crispEdges"
            aria-hidden="true"
            focusable="false"
        >
            {rows.flatMap((row, y) =>
                [...row].map((ch, x) =>
                    colors[ch] ? (
                        <rect
                            key={`${x}-${y}`}
                            x={x}
                            y={y}
                            width={1}
                            height={1}
                            fill={colors[ch]}
                        />
                    ) : null,
                ),
            )}
        </svg>
    );
};

export default PixelIcon;
