import { spriteDataURI } from "../data/sprites";

/*
 * Lightweight 8-bit particles.
 *
 * Replaces js-confetti / tsparticles, which repainted a full-screen canvas
 * (40 big emoji glyphs re-rasterised every frame in a JS loop). Here:
 *  - a handful of tiny pixel sprites (<img> of a cached 10x10 SVG),
 *  - animated only with transform + opacity through the Web Animations API,
 *    so the browser runs them on the compositor with zero JS per frame,
 *  - `steps()` timing and 90° rotations for an 8-bit look,
 *  - integer sprite scales (2x/3x/4x) so pixels stay crisp,
 *  - a global cap on live particles, auto-cleanup, and nothing at all
 *    when the visitor prefers reduced motion.
 */

const MAX_LIVE = 40;
let live = 0;
let layer: HTMLDivElement | null = null;

const prefersReducedMotion = () =>
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

const getLayer = () => {
    if (layer?.isConnected) return layer;
    layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    Object.assign(layer.style, {
        position: "fixed",
        inset: "0",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: "60",
        contain: "strict",
    });
    document.body.appendChild(layer);
    return layer;
};

/**
 * Launch one particle along a ballistic path.
 * Keyframes are pre-computed once (12 samples); the browser interpolates them.
 */
type Particle = {
    src: string;
    size: number;
    x0: number;
    y0: number;
    vx: number;
    vy: number;
    gravity: number;
    duration: number;
    delay: number;
    spin: number;
    pixelated: boolean;
};

const launch = ({
    src,
    size,
    x0,
    y0,
    vx,
    vy,
    gravity,
    duration,
    delay,
    spin,
    pixelated,
}: Particle) => {
    if (live >= MAX_LIVE) return;
    live += 1;

    const el = document.createElement("img");
    el.src = src;
    el.alt = "";
    el.width = size;
    el.height = size;
    el.decoding = "async";
    Object.assign(el.style, {
        position: "absolute",
        left: "0",
        top: "0",
        width: `${size}px`,
        height: `${size}px`,
        imageRendering: pixelated ? "pixelated" : "auto",
        willChange: "transform, opacity",
        transform: `translate(${x0}px, ${y0}px)`,
        opacity: "0",
    });
    getLayer().appendChild(el);

    const seconds = duration / 1000;
    const samples = 12;
    const keyframes: Keyframe[] = [];
    for (let i = 0; i <= samples; i++) {
        const p = i / samples;
        const t = p * seconds;
        const x = x0 + vx * t;
        const y = y0 + vy * t + 0.5 * gravity * t * t;
        const angle = Math.round((spin * p) / 90) * 90; // quarter turns only
        keyframes.push({
            transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${angle}deg)`,
            opacity: p > 0.75 ? Math.max(0, 1 - (p - 0.75) / 0.25) : 1,
            offset: p,
        });
    }

    const animation = el.animate(keyframes, {
        duration,
        delay,
        easing: `steps(${Math.round(seconds * 18)}, end)`, // ~18 fps: chunky, 8-bit motion
        fill: "both",
    });
    const cleanup = () => {
        el.remove();
        live -= 1;
    };
    animation.onfinish = cleanup;
    animation.oncancel = cleanup;
};

/**
 * Decode sprite images ahead of time, when the browser is idle, so the first
 * click does not pay for it (that was the only hitch left on slow phones).
 */
const warmed = new Set<string>();
export const preloadSprites = (spriteNames: string[] = []) => {
    const todo = spriteNames.filter((n) => !warmed.has(n));
    if (!todo.length || prefersReducedMotion()) return;
    todo.forEach((n) => warmed.add(n));
    const run = () =>
        todo.forEach((name) => {
            const img = new Image();
            img.src = spriteDataURI(name) ?? "";
            img.decode?.().catch(() => {});
        });
    if ("requestIdleCallback" in window)
        window.requestIdleCallback(run, { timeout: 3000 });
    else setTimeout(run, 1500);
};

const scaleFor = () => (window.innerWidth < 640 ? [2, 3] : [3, 4]);

/**
 * Pixel sprites thrown in from both lower corners, arcing up and falling
 * (the old "emoji confetti at the sides", made light).
 * @param spriteNames - PixelIcon sprite names, e.g. ["maple", "leaf"].
 */
export const pixelRainSides = (spriteNames = ["maple", "leaf"], { perSide = 8 } = {}) => {
    if (prefersReducedMotion()) return;
    const sources = spriteNames
        .map((n) => spriteDataURI(n))
        .filter((s): s is string => Boolean(s));
    if (!sources.length) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const scales = scaleFor();

    for (const side of [-1, 1]) {
        for (let i = 0; i < perSide; i++) {
            const size = 10 * pick(scales);
            const tPeak = rand(0.55, 0.8); // seconds to reach the top of the arc
            const rise = H * rand(0.45, 0.75);
            const gravity = (2 * rise) / (tPeak * tPeak);
            launch({
                src: pick(sources),
                size,
                x0: side < 0 ? -size : W,
                y0: H * rand(0.8, 0.95),
                vx: -side * W * rand(0.12, 0.3),
                vy: -gravity * tPeak,
                gravity,
                duration: rand(1700, 2200),
                delay: rand(0, 250),
                spin: rand(180, 540) * (Math.random() < 0.5 ? -1 : 1),
                pixelated: true,
            });
        }
    }
};

/**
 * Small burst out of an element (e.g. an inventory slot).
 * @param origin - element the particles come out of.
 * @param src - image URL for the particles.
 */
export const pixelBurstFrom = (
    origin: Element | null,
    src: string | null,
    { count = 10, pixelated = false } = {},
) => {
    if (prefersReducedMotion() || !origin || !src) return;
    const rect = origin.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const scales = scaleFor();

    for (let i = 0; i < count; i++) {
        const size = 8 * pick(scales);
        const angle = rand(-160, -20) * (Math.PI / 180); // mostly upwards
        const speed = rand(260, 480);
        launch({
            src,
            size,
            x0: cx - size / 2,
            y0: cy - size / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 1400,
            duration: rand(800, 1100),
            delay: rand(0, 80),
            spin: rand(90, 360) * (Math.random() < 0.5 ? -1 : 1),
            pixelated,
        });
    }
};
