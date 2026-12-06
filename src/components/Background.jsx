import React from "react";
import "../styles/Background.css";

/*
 * Cozy 8-bit dusk scene drawn on a 320x180 pixel grid with crisp edges.
 * Static SVG + a few CSS step animations: much lighter than a WebGL shader
 * and it stops moving with prefers-reduced-motion.
 */
const W = 320;
const H = 180;

// Stepped horizon built from a wave function, snapped to a 4px grid.
const steppedRidge = (base, amp, freq, phase, step = 4) => {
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

// Pixel pine: stacked rectangles that get narrower towards the top.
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

const stars = [
    [18, 12],
    [44, 30],
    [70, 8],
    [96, 22],
    [132, 14],
    [160, 34],
    [188, 10],
    [214, 26],
    [242, 6],
    [268, 20],
    [296, 12],
    [306, 38],
    [8, 44],
    [122, 42],
];

const fireflies = [
    [60, 150, 0],
    [110, 160, 1.2],
    [176, 148, 2.1],
    [228, 158, 0.6],
    [286, 152, 1.7],
];

const farPines = [12, 34, 58, 90, 118, 150, 184, 212, 248, 270, 300];
const nearPines = [6, 40, 78, 104, 140, 300, 316];

const PixelScene = () => (
    <svg
        className="pixel-scene"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        shapeRendering="crispEdges"
        aria-hidden="true"
        focusable="false"
    >
        {/* Sky in hard bands */}
        <rect width={W} height={H} fill="#1f2240" />
        <rect y={46} width={W} height={30} fill="#2a2f55" />
        <rect y={76} width={W} height={22} fill="#3b4a6b" />
        <rect y={98} width={W} height={12} fill="#6b4d66" />
        <rect y={110} width={W} height={8} fill="#a85a52" />
        <rect y={118} width={W} height={8} fill="#e0703a" />

        {/* Stars */}
        <g fill="#fff6e0">
            {stars.map(([x, y], i) => (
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

        {/* Moon */}
        <g fill="#f4e4c1">
            <rect x={258} y={22} width={12} height={16} />
            <rect x={256} y={24} width={16} height={12} />
        </g>
        <g fill="#2a2f55">
            <rect x={264} y={22} width={8} height={12} />
            <rect x={262} y={24} width={10} height={8} />
        </g>

        {/* Mountains & hills */}
        <path d={steppedRidge(112, 14, 0.018, 1.2)} fill="#2d3550" />
        <path d={steppedRidge(130, 8, 0.03, 4.1)} fill="#24412f" />
        <g>
            {farPines.map((x, i) => (
                <Pine
                    key={i}
                    x={x}
                    y={136 + (i % 3) * 2}
                    h={18 + (i % 3) * 4}
                    color="#1d3427"
                />
            ))}
        </g>

        {/* Cabin with a warm window */}
        <g>
            <rect x={222} y={134} width={36} height={20} fill="#5a3a22" />
            <rect x={218} y={130} width={44} height={4} fill="#b8434a" />
            <rect x={222} y={126} width={36} height={4} fill="#b8434a" />
            <rect x={226} y={122} width={28} height={4} fill="#b8434a" />
            <rect x={232} y={118} width={16} height={4} fill="#b8434a" />
            <rect x={248} y={112} width={6} height={12} fill="#2b1d14" />
            <rect
                x={228}
                y={140}
                width={8}
                height={8}
                fill="#d9a441"
                className="pixel-scene__window"
            />
            <rect x={231} y={140} width={2} height={8} fill="#5a3a22" />
            <rect x={242} y={140} width={10} height={14} fill="#2b1d14" />
            <rect
                className="pixel-scene__smoke"
                x={250}
                y={104}
                width={4}
                height={4}
                fill="#6b6f8a"
            />
            <rect
                className="pixel-scene__smoke"
                style={{ animationDelay: "1.4s" }}
                x={248}
                y={104}
                width={4}
                height={4}
                fill="#6b6f8a"
            />
        </g>

        {/* Ground */}
        <path d={steppedRidge(156, 3, 0.05, 0.3)} fill="#4f7a3a" />
        <rect y={164} width={W} height={H - 164} fill="#3d5f2d" />
        <g fill="#8cb04a">
            {Array.from({ length: 40 }, (_, i) => (
                <rect
                    key={i}
                    x={i * 8 + (i % 3) * 2}
                    y={156 + (i % 2) * 2}
                    width={2}
                    height={2}
                />
            ))}
        </g>
        <g>
            {nearPines.map((x, i) => (
                <Pine key={i} x={x} y={170} h={34 + (i % 2) * 8} color="#16261c" />
            ))}
        </g>

        {/* Fireflies */}
        <g fill="#f5d76e">
            {fireflies.map(([x, y, delay], i) => (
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
    </svg>
);

export default function Background({ children }) {
    return (
        <div className="relative min-h-[100dvh] w-full">
            <div className="fixed inset-0 -z-10 overflow-hidden bg-px-night">
                <PixelScene />
            </div>
            <div className="relative z-10">{children}</div>
        </div>
    );
}
