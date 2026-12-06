/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./dist/**/*.html", "./public/**/*.html", "./src/**/*.{js,jsx,ts,tsx}"],
    darkMode: "class", // or 'media' or 'class'
    theme: {
        animatedSettings: {
            animatedSpeed: 1000,
            heartBeatSpeed: 500,
            hingeSpeed: 2000,
            bounceInSpeed: 750,
            bounceOutSpeed: 750,
            animationDelaySpeed: 500,
            classes: [],
        },
        extend: {
            screens: {
                "-2xl": { max: "1535px" },
                "-xl": { max: "1279px" },
                "-lg": { max: "1023px" },
                "-md": { max: "767px" },
                "-sm": { max: "639px" },
            },
            fontFamily: {
                pixel: ['"Pixelify Sans"', "ui-monospace", "monospace"],
                body: ['"Outfit"', "ui-sans-serif", "system-ui", "sans-serif"],
            },
            colors: {
                "cream-50": "#faebd7",
                "cream-100": "#fcdeba",
                "cream-200": "#e7c7a5",
                "cream-300": "#d2b18f",
                "cream-400": "#bd9a7a",
                "cream-500": "#a98365",
                "cream-600": "#946c4f",
                "cream-700": "#7f563a",
                "cream-800": "#6a3f24",
                "cream-900": "#55280f",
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
                fall: "fall 5s ease-in forwards",
                "restart-fall": "restart-fall 1.5s ease-in forwards",
                "pixel-pop": "pixel-pop 0.45s steps(4, end) both",
                blink: "blink 1s steps(1, end) infinite",
                "nudge-x": "nudge-x 0.8s steps(2, end) infinite",
            },
            keyframes: {
                fall: {
                    "0%, 5%": {
                        transform: "translate(0%, -1rem) scale(1.35) rotate(45deg)",
                    },
                    "50%, 51%": {
                        transform: "translate(-10%, 20%) scale(1.20) rotate(80deg)",
                        opacity: 1,
                    },
                    "70%": { opacity: 1 },
                    "100%": {
                        transform: "translate(250%, 300%) rotate(-10deg)",
                        opacity: 0,
                        display: "none",
                    },
                },
                "restart-fall": {
                    "0%": {
                        scale: 0.7,
                        opacity: 0,
                    },
                    "100%": {
                        scale: 1,
                        opacity: 1,
                    },
                },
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
    plugins: [require("tailwindcss-animatecss")],
};
