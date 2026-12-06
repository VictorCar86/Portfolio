import React from "react";
import clsx from "clsx";
import "../styles/Confetti.css";

/*
 * Confetti made of the clicked icon. The SVG is taken from the DOM (with its
 * computed colors inlined) instead of react-dom/server, which kept ~250 kB
 * out of the bundle.
 */
const showConfetti = async (svgEl, styles) => {
    if (!svgEl) return;
    const clone = svgEl.cloneNode(true);
    const computed = getComputedStyle(svgEl);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", "64");
    clone.setAttribute("height", "64");
    clone.style.fill = styles?.fill || computed.fill;
    if (styles?.background) clone.style.background = styles.background;
    const url = URL.createObjectURL(
        new Blob([clone.outerHTML], { type: "image/svg+xml" }),
    );
    // Loaded on first click: keeps the particles engine out of the initial bundle.
    const { confetti } = await import("@tsparticles/confetti");
    confetti({
        zIndex: 9999,
        spread: 360,
        ticks: 200,
        gravity: 1,
        decay: 0.94,
        startVelocity: 30,
        particleCount: 40,
        scalar: 3,
        origin: { x: 0.5, y: 1 },
        shapes: ["image"],
        shapeOptions: { image: [{ src: url, width: 32, height: 32 }] },
    });
};

/** One inventory slot. */
const ToolBanner = ({ icon: Icon, name = "", className = "", styles, hint = "" }) => {
    return (
        <button
            className="inventory-slot group"
            onClick={(e) => {
                const reduced = window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                ).matches;
                if (!reduced) showConfetti(e.currentTarget.querySelector("svg"), styles);
            }}
            type="button"
            title={hint}
        >
            <span className="inventory-slot__icon" aria-hidden="true">
                <Icon className={clsx("w-full h-full", className)} />
            </span>
            <span className="inventory-slot__name">{name}</span>
        </button>
    );
};

export default ToolBanner;
