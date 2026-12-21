/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{astro,html,js,ts,md}"],
    darkMode: "class", // or 'media' or 'class'
    theme: {
        extend: {
            screens: {
                "-2xl": { max: "1535px" },
                "-xl": { max: "1279px" },
                "-lg": { max: "1023px" },
                "-md": { max: "767px" },
                "-sm": { max: "639px" },
            },
            fontFamily: {
                // Self-hosted by Astro's Fonts API (see astro.config.mjs), fallbacks included.
                pixel: ["var(--font-pixelify)"],
                body: ["var(--font-outfit)"],
            },
            colors: {
                // "Cozy 8-bit" limited palette
                px: {
                    ink: "#2b1d14",
                    bark: "#5a3a22",
                    wood: "#8b5a2b",
                    honey: "#d9a441",
                    cream: "#f4e4c1",
                    paper: "#fff6e0",
                    moss: "#4f7a3a",
                    leaf: "#8cb04a",
                    dusk: "#3b4a6b",
                    night: "#1f2240",
                    ember: "#e0703a",
                    berry: "#b8434a",
                },
            },
            animation: {
                "pixel-pop": "pixel-pop 0.45s steps(4, end) both",
                blink: "blink 1s steps(1, end) infinite",
                "nudge-x": "nudge-x 0.8s steps(2, end) infinite",
            },
            keyframes: {
                // Only transforms: content stays visible even if the animation never runs.
                "pixel-pop": {
                    "0%": { transform: "scale(0.92) translateY(8px)" },
                    "100%": { transform: "none" },
                },
                blink: {
                    "0%": { opacity: 1 },
                    "50%": { opacity: 0 },
                },
                "nudge-x": {
                    "0%": { transform: "translateX(0)" },
                    "50%": { transform: "translateX(3px)" },
                },
            },
        },
    },
    plugins: [],
};
