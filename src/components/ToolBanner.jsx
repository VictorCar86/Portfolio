import React from "react";
import clsx from "clsx";
import { pixelBurstFrom } from "../utils/pixelBurst";

/** The slot's own icon as an image URL, with its computed colors inlined. */
const iconImage = (svgEl, styles) => {
    if (!svgEl) return null;
    const clone = svgEl.cloneNode(true);
    const computed = getComputedStyle(svgEl);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.removeAttribute("class");
    clone.style.fill = styles?.fill || computed.fill;
    if (styles?.background) clone.style.background = styles.background;
    return `data:image/svg+xml;utf8,${encodeURIComponent(clone.outerHTML)}`;
};

/** One inventory slot. */
const ToolBanner = ({ icon: Icon, name = "", className = "", styles, hint = "" }) => {
    return (
        <button
            className="inventory-slot group"
            onClick={(e) => {
                const slot = e.currentTarget;
                pixelBurstFrom(slot, iconImage(slot.querySelector("svg"), styles));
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
