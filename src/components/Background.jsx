import React, { useEffect, useMemo, useState } from "react";
import useMediaQuery from "../hooks/useMediaQuery";
import "../styles/Background.css";

/*
 * Cozy 8-bit forest scene drawn with crisp-edged SVG rects.
 * - Follows the visitor's local time: day, dusk (dawn/sunset) or night.
 * - Has its own composition for portrait screens instead of a crop.
 * - Static SVG + CSS step animations; everything stops with reduced motion.
 */

const THEMES = {
    day: {
        sky: ["#6fa8d6", "#82b8de", "#97c6e3", "#b2d6e8", "#cde4e6", "#e8ecd6"],
        body: "sun",
        stars: false,
        fireflies: false,
        windowLit: false,
        clouds: true,
        mountain: "#7d93b8",
        hill: "#4c7d43",
        farPine: "#335f3a",
        ground: "#5e9440",
        groundDark: "#4a7a33",
        grass: "#9cc95a",
        nearPine: "#24472c",
        smoke: "#d8dde6",
    },
    dusk: {
        sky: ["#1f2240", "#2a2f55", "#3b4a6b", "#6b4d66", "#a85a52", "#e0703a"],
        body: "sun",
        stars: true,
        fireflies: true,
        windowLit: true,
        clouds: false,
        mountain: "#2d3550",
        hill: "#24412f",
        farPine: "#1d3427",
        ground: "#4f7a3a",
        groundDark: "#3d5f2d",
        grass: "#8cb04a",
        nearPine: "#16261c",
        smoke: "#6b6f8a",
    },
    night: {
        sky: ["#12142b", "#181b36", "#1f2240", "#262b4d", "#2f355a", "#3b4a6b"],
        body: "moon",
        stars: true,
        fireflies: true,
        windowLit: true,
        clouds: false,
        mountain: "#232a44",
        hill: "#1b3326",
        farPine: "#142a1f",
        ground: "#355a2a",
        groundDark: "#2a4a22",
        grass: "#5f8a3a",
        nearPine: "#0f1d15",
        smoke: "#4b4f6a",
    },
};

export const themeForHour = (h) => {
    if (h >= 7 && h < 17) return "day";
    if ((h >= 17 && h < 20) || (h >= 5 && h < 7)) return "dusk";
    return "night";
};

// Small deterministic PRNG so the scene is identical on every render.
const rng = (seed) => () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
};

const steppedRidge = (W, H, base, amp, freq, phase, step = 4) => {
    let d = `M0 ${H}`;
    for (let x = 0; x <= W; x += step) {
        const y =
            Math.round(
                (base -
                    amp * Math.sin(x * freq + phase) -
                    (amp / 2) * Math.sin(x * freq * 2.3 + phase * 1.7)) /
                    2,
            ) * 2;
        d += ` L${x} ${y} L${x + step} ${y}`;
    }
    return `${d} L${W} ${H} Z`;
};

const Pine = ({ x, y, h = 24, color }) => {
    const rows = [];
    const layers = Math.floor(h / 4);
    for (let i = 0; i < layers; i++) {
        const w = 2 + Math.floor(((layers - i) / layers) * (h / 2.2)) * 2;
        rows.push(
            <rect key={i} x={x - w / 2} y={y - (i + 1) * 4} width={w} height={4} />,
        );
    }
    return (
        <g fill={color}>
            <rect x={x - 1} y={y - 2} width={2} height={4} />
            {rows}
        </g>
    );
};

const Cloud = ({ x, y, className, style }) => (
    <g className={className} style={style} fill="#fff6e0">
        <rect x={x} y={y + 4} width={28} height={6} />
        <rect x={x + 4} y={y} width={12} height={6} />
        <rect x={x + 14} y={y + 2} width={10} height={4} />
    </g>
);

const Cabin = ({ x, y, lit, smoke }) => (
    <g>
        <rect x={x} y={y - 20} width={36} height={20} fill="#5a3a22" />
        <rect x={x - 4} y={y - 24} width={44} height={4} fill="#b8434a" />
        <rect x={x} y={y - 28} width={36} height={4} fill="#b8434a" />
        <rect x={x + 4} y={y - 32} width={28} height={4} fill="#b8434a" />
        <rect x={x + 10} y={y - 36} width={16} height={4} fill="#b8434a" />
        <rect x={x + 26} y={y - 42} width={6} height={12} fill="#2b1d14" />
        <rect
            x={x + 6}
            y={y - 14}
            width={8}
            height={8}
            fill={lit ? "#d9a441" : "#8b5a2b"}
            className={lit ? "pixel-scene__window" : undefined}
        />
        <rect x={x + 9} y={y - 14} width={2} height={8} fill="#5a3a22" />
        <rect x={x + 20} y={y - 14} width={10} height={14} fill="#2b1d14" />
        {[0, 1.4].map((delay) => (
            <rect
                key={delay}
                className="pixel-scene__smoke"
                style={{ animationDelay: `${delay}s` }}
                x={x + 28 - delay * 2}
                y={y - 50}
                width={4}
                height={4}
                fill={smoke}
            />
        ))}
    </g>
);

const Scene = ({ portrait, themeName }) => {
    const theme = THEMES[themeName];
    const W = portrait ? 180 : 320;
    const H = portrait ? 320 : 180;
    const fy = (f) => Math.round((H * f) / 2) * 2; // fraction of height, on a 2px grid

    const layout = useMemo(() => {
        const r = rng(portrait ? 7 : 3);
        const stars = Array.from({ length: portrait ? 26 : 18 }, () => [
            Math.floor(r() * W),
            Math.floor(r() * H * (portrait ? 0.6 : 0.4)),
        ]);
        const farPines = [];
        for (let x = 6; x < W; x += 18 + Math.floor(r() * 14)) farPines.push(x);
        const nearPines = [];
        for (let x = 4; x < W; x += 22 + Math.floor(r() * 30)) nearPines.push(x);
        const fireflies = Array.from({ length: 6 }, (_, i) => [
            Math.floor(r() * W),
            fy(0.86) + Math.floor(r() * 10) - 4,
            (i * 0.8) % 4,
        ]);
        const leaves = Array.from({ length: 5 }, (_, i) => [
            Math.floor(r() * W),
            i * 1.7,
            i % 2 ? "#e0703a" : "#d9a441",
        ]);
        return { stars, farPines, nearPines, fireflies, leaves };
    }, [portrait, W, H]);

    const cabinX = portrait ? 104 : 222;
    const bodyX = portrait ? 128 : 256;
    const bodyY = themeName === "day" ? (portrait ? 40 : 18) : portrait ? 52 : 22;
    const bands = [0, 0.256, 0.42, 0.544, 0.61, 0.656].map(fy);
    const groundY = fy(0.866);

    // Near pines must leave the cabin visible.
    const nearPines = layout.nearPines.filter((x) => x < cabinX - 12 || x > cabinX + 52);

    return (
        <svg
            className="pixel-scene"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="xMidYMax slice"
            shapeRendering="crispEdges"
            aria-hidden="true"
            focusable="false"
        >
            {/* Sky in hard bands */}
            {bands.map((y, i) => (
                <rect key={i} y={y} width={W} height={H - y} fill={theme.sky[i]} />
            ))}

            {theme.stars && (
                <g fill="#fff6e0">
                    {layout.stars.map(([x, y], i) => (
                        <rect
                            key={i}
                            className="pixel-scene__star"
                            style={{ animationDelay: `${(i % 5) * 0.7}s` }}
                            x={x}
                            y={y}
                            width={i % 4 === 0 ? 2 : 1}
                            height={i % 4 === 0 ? 2 : 1}
                        />
                    ))}
                </g>
            )}

            {theme.body === "moon" ? (
                <g>
                    <g fill="#f4e4c1">
                        <rect x={bodyX} y={bodyY} width={12} height={16} />
                        <rect x={bodyX - 2} y={bodyY + 2} width={16} height={12} />
                    </g>
                    <g fill={theme.sky[0]}>
                        <rect x={bodyX + 6} y={bodyY} width={8} height={12} />
                        <rect x={bodyX + 4} y={bodyY + 2} width={10} height={8} />
                    </g>
                </g>
            ) : (
                <g fill={themeName === "day" ? "#f5d76e" : "#f4a259"}>
                    <rect
                        x={bodyX}
                        y={themeName === "day" ? bodyY : bands[4] - 4}
                        width={14}
                        height={18}
                    />
                    <rect
                        x={bodyX - 2}
                        y={(themeName === "day" ? bodyY : bands[4] - 4) + 2}
                        width={18}
                        height={14}
                    />
                </g>
            )}

            {theme.clouds && (
                <>
                    <Cloud x={20} y={fy(0.12)} className="pixel-scene__cloud" />
                    <Cloud
                        x={portrait ? 90 : 170}
                        y={fy(0.24)}
                        className="pixel-scene__cloud"
                        style={{ animationDelay: "-12s" }}
                    />
                </>
            )}

            {/* Mountains & hills */}
            <path
                d={steppedRidge(W, H, fy(0.62), 14, 0.018, 1.2)}
                fill={theme.mountain}
            />
            <path d={steppedRidge(W, H, fy(0.72), 8, 0.03, 4.1)} fill={theme.hill} />
            {layout.farPines.map((x, i) => (
                <Pine
                    key={i}
                    x={x}
                    y={fy(0.755) + (i % 3) * 2}
                    h={18 + (i % 3) * 4}
                    color={theme.farPine}
                />
            ))}

            <Cabin x={cabinX} y={groundY - 2} lit={theme.windowLit} smoke={theme.smoke} />

            {/* Ground */}
            <path d={steppedRidge(W, H, groundY, 3, 0.05, 0.3)} fill={theme.ground} />
            <rect y={fy(0.91)} width={W} height={H} fill={theme.groundDark} />
            <g fill={theme.grass}>
                {Array.from({ length: Math.ceil(W / 8) }, (_, i) => (
                    <rect
                        key={i}
                        x={i * 8 + (i % 3) * 2}
                        y={groundY + (i % 2) * 2}
                        width={2}
                        height={2}
                    />
                ))}
            </g>
            {nearPines.map((x, i) => (
                <Pine
                    key={i}
                    x={x}
                    y={fy(0.944)}
                    h={34 + (i % 2) * 8}
                    color={theme.nearPine}
                />
            ))}

            {/* Falling leaves: the autumn touch of the original design */}
            {layout.leaves.map(([x, delay, color], i) => (
                <g
                    key={i}
                    className="pixel-scene__leaf"
                    style={{ animationDelay: `${delay}s` }}
                    fill={color}
                >
                    <rect x={x} y={-6} width={3} height={2} />
                    <rect x={x + 1} y={-4} width={2} height={2} />
                </g>
            ))}

            {theme.fireflies && (
                <g fill="#f5d76e">
                    {layout.fireflies.map(([x, y, delay], i) => (
                        <rect
                            key={i}
                            className="pixel-scene__firefly"
                            style={{ animationDelay: `${delay}s` }}
                            x={x}
                            y={y}
                            width={2}
                            height={2}
                        />
                    ))}
                </g>
            )}
        </svg>
    );
};

/** Current time of day, re-checked every few minutes. `?time=day|dusk|night` forces one. */
const useTimeOfDay = () => {
    const forced = new URLSearchParams(window.location.search).get("time");
    const [name, setName] = useState(() =>
        THEMES[forced] ? forced : themeForHour(new Date().getHours()),
    );
    useEffect(() => {
        if (THEMES[forced]) return;
        const id = setInterval(
            () => setName(themeForHour(new Date().getHours())),
            5 * 60 * 1000,
        );
        return () => clearInterval(id);
    }, [forced]);
    return name;
};

export default function Background({ children }) {
    const portrait = useMediaQuery("(max-aspect-ratio: 4/5)");
    const themeName = useTimeOfDay();

    useEffect(() => {
        document.documentElement.dataset.time = themeName;
    }, [themeName]);

    return (
        <div className="relative min-h-[100dvh] w-full">
            <div
                className="fixed inset-0 -z-10 overflow-hidden"
                style={{ backgroundColor: THEMES[themeName].sky[0] }}
            >
                <Scene portrait={portrait} themeName={themeName} />
            </div>
            <div className="relative z-10">{children}</div>
        </div>
    );
}
