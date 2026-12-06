import React from "react";

// Palette keys used in the sprite strings below.
export const colors = {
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
export const sprites = {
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
    sprout: [
        "..........",
        "..........",
        "..ll..ll..",
        ".llml.mll.",
        ".lmmlmmml.",
        "...lmml...",
        "....mm....",
        "....mm....",
        "..wwwwww..",
        "...wwww...",
    ],
    mushroom: [
        "...rrrr...",
        ".rrprrprr.",
        "rrrrrrrprr",
        "rprrrrrrrr",
        "kkkkkkkkkk",
        "...cccc...",
        "...cpcc...",
        "...cccc...",
        "..mcccc.m.",
        ".mmmmmmmm.",
    ],
    flower: [
        "....hh....",
        "...hehh...",
        "...hhhh...",
        "....hh....",
        "....m.....",
        "..l.m.....",
        "..llm.....",
        "....m.l...",
        "....mll...",
        "....m.....",
    ],
    leaf: [
        "....ee....",
        "..e.ee.e..",
        "..eeeeee..",
        "eeeeeeeeee",
        ".eeeheeee.",
        "..eeheee..",
        ".eeeheeee.",
        "....h.....",
        "....h.....",
        "...h......",
    ],
    maple: [
        ".......ee.......",
        "......eeee......",
        "..e...eeee...e..",
        "..ee.eeeeer.ee..",
        "..eeeeeeeeerre..",
        "e.eeeeeeeeeere.e",
        "eeeeeeeheeeeerre",
        ".eeeeeeheeeeerr.",
        "..eeeeeheeeere..",
        "eeeeeeeheeeeerre",
        ".eeeeeeheeeerre.",
        "...eeeeheeerr...",
        ".....eeheer.....",
        ".......h........",
        ".......h........",
        "......h.........",
    ],
    heart: [
        "..........",
        ".rr...rr..",
        "rrrr.rrrr.",
        "rprrrrrrr.",
        "rrrrrrrrr.",
        ".rrrrrrr..",
        "..rrrrr...",
        "...rrr....",
        "....r.....",
        "..........",
    ],
    heartEmpty: [
        "..........",
        ".kk...kk..",
        "kcck.kcck.",
        "kcccccccck",
        "kcccccccck",
        ".kcccccck.",
        "..kcccck..",
        "...kcck...",
        "....kk....",
        "..........",
    ],
    mailbox: [
        "..........",
        ".kkkkkk.r.",
        "kwwwwwwkrr",
        "kwkkkkwkr.",
        "kwkppkwkr.",
        "kwkkkkwk..",
        "kwwwwwwk..",
        ".kkkkkk...",
        "....bb....",
        "..mmbbmm..",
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

/** Sprite as a standalone SVG data URI (for <img>, CSS backgrounds, particles). */
const uriCache = new Map();
export const spriteDataURI = (name) => {
    if (uriCache.has(name)) return uriCache.get(name);
    const rows = sprites[name];
    if (!rows) return null;
    let rects = "";
    rows.forEach((row, y) =>
        [...row].forEach((ch, x) => {
            if (colors[ch])
                rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${colors[ch]}"/>`;
        }),
    );
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges">${rects}</svg>`;
    const uri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
    uriCache.set(name, uri);
    return uri;
};

const PixelIcon = ({ name, className = "" }) => {
    const rows = sprites[name];
    if (!rows) return null;
    return (
        <svg
            className={className}
            viewBox={`0 0 ${rows[0].length} ${rows.length}`}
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
