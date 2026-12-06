import { create } from "zustand";

/*
 * Tiny 8-bit sound effects made with Web Audio (square/triangle waves),
 * no audio files. Off by default; the choice is remembered.
 */
const STORAGE_KEY = "portfolio-sound";

const readSaved = () => {
    try {
        return localStorage.getItem(STORAGE_KEY) === "on";
    } catch {
        return false;
    }
};

export const useSoundStore = create((set) => ({
    enabled: readSaved(),
    toggle: () =>
        set((s) => {
            const enabled = !s.enabled;
            try {
                localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
            } catch {
                /* ignore */
            }
            if (enabled) playSfx("select", true);
            return { enabled };
        }),
}));

// [frequency Hz, duration s] notes per effect.
const EFFECTS = {
    select: {
        wave: "square",
        notes: [
            [660, 0.05],
            [990, 0.07],
        ],
    },
    open: {
        wave: "square",
        notes: [
            [523, 0.05],
            [659, 0.05],
            [784, 0.08],
        ],
    },
    back: {
        wave: "square",
        notes: [
            [784, 0.05],
            [523, 0.08],
        ],
    },
    text: { wave: "triangle", notes: [[880, 0.03]] },
    leaf: {
        wave: "triangle",
        notes: [
            [988, 0.06],
            [784, 0.06],
            [659, 0.06],
            [523, 0.1],
        ],
    },
};

let ctx = null;

export const playSfx = (name, force = false) => {
    if (!force && !useSoundStore.getState().enabled) return;
    const effect = EFFECTS[name];
    if (!effect) return;
    try {
        ctx ||= new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === "suspended") ctx.resume();
        let t = ctx.currentTime;
        for (const [freq, dur] of effect.notes) {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = effect.wave;
            osc.frequency.setValueAtTime(freq, t);
            gain.gain.setValueAtTime(0.06, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            osc.connect(gain).connect(ctx.destination);
            osc.start(t);
            osc.stop(t + dur);
            t += dur;
        }
    } catch {
        // Audio not available: stay silent.
    }
};
