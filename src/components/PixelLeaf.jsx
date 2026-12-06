import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import PixelIcon from "./PixelIcon";
import confettiAtSides from "../utils/confettiAtSides";
import useLanguageStore from "../store/languageStore";
import { useReducedMotion } from "../hooks/useTypewriter";
import { playSfx } from "../utils/sfx";

/*
 * The maple leaf behind the portrait (the original cozy detail), now in pixels.
 * Click it: it falls in steps, autumn confetti rains and a new leaf grows back.
 */
const PixelLeaf = ({ className = "" }) => {
    const lang = useLanguageStore((s) => s.lang);
    const reduced = useReducedMotion();
    const [state, setState] = useState("idle"); // idle | falling | growing
    const timers = useRef([]);

    useEffect(() => () => timers.current.forEach(clearTimeout), []);

    const shake = () => {
        if (state !== "idle") return;
        playSfx("leaf");
        if (!reduced) confettiAtSides();
        setState("falling");
        timers.current.push(
            setTimeout(() => setState("growing"), reduced ? 300 : 2600),
            setTimeout(() => setState("idle"), reduced ? 600 : 3600),
        );
    };

    return (
        <button
            type="button"
            onClick={shake}
            aria-label={
                lang === "en" ? "Shake the maple leaf" : "Sacudir la hoja de arce"
            }
            aria-disabled={state !== "idle"}
            className={clsx("pixel-leaf", `pixel-leaf--${state}`, className)}
        >
            <PixelIcon name="maple" className="w-full h-full" />
        </button>
    );
};

export default PixelLeaf;
