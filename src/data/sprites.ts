/* 8-bit sprites shared by the server (PixelIcon.astro) and the browser (particles). */

// Palette keys used in the sprite strings below.
export const colors: Record<string, string> = {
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
export const sprites: Record<string, string[]> = {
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

export type SpriteName = keyof typeof sprites;

/** Rows of a sprite merged into horizontal runs of one color: far fewer <rect>s. */
export const spriteRuns = (name: string) => {
    const rows = sprites[name] ?? [];
    const runs: { x: number; y: number; w: number; fill: string }[] = [];
    rows.forEach((row, y) => {
        let x = 0;
        while (x < row.length) {
            const ch = row[x];
            let w = 1;
            while (row[x + w] === ch) w++;
            if (colors[ch]) runs.push({ x, y, w, fill: colors[ch] });
            x += w;
        }
    });
    return { width: rows[0]?.length ?? 0, height: rows.length, runs };
};

const uriCache = new Map<string, string>();

/** Sprite as a standalone SVG data URI (for <img>, CSS backgrounds, particles). */
export const spriteDataURI = (name: string): string | null => {
    if (uriCache.has(name)) return uriCache.get(name)!;
    if (!sprites[name]) return null;
    const { width, height, runs } = spriteRuns(name);
    const rects = runs
        .map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="1" fill="${r.fill}"/>`)
        .join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">${rects}</svg>`;
    const uri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
    uriCache.set(name, uri);
    return uri;
};
