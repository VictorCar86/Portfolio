import { useEffect, useState } from "react";
import useMediaQuery from "./useMediaQuery";

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/**
 * Reveals `text` a few characters at a time, like an RPG dialog box.
 * Returns the visible text, whether it is finished and a function to finish now.
 * With reduced motion (or `enabled` false) the full text is shown at once.
 */
const useTypewriter = (text, { enabled = true, speed = 22, step = 2 } = {}) => {
    const reduced = useReducedMotion();
    const animate = enabled && !reduced;
    const [count, setCount] = useState(animate ? 0 : text.length);

    useEffect(() => {
        if (!animate) {
            setCount(text.length);
            return;
        }
        setCount(0);
        const id = setInterval(() => {
            setCount((c) => {
                if (c + step >= text.length) {
                    clearInterval(id);
                    return text.length;
                }
                return c + step;
            });
        }, speed);
        return () => clearInterval(id);
    }, [text, animate, speed, step]);

    const done = count >= text.length;
    return { visible: text.slice(0, count), done, finish: () => setCount(text.length) };
};

export default useTypewriter;
