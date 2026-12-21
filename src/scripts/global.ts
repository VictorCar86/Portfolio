/*
 * Behaviour shared by every page. Bundled once and loaded as a deferred module.
 */
import { playSfx, setSound, soundEnabled } from "../lib/sfx";

const root = document.documentElement;
const isHub = root.dataset.view === "hub";
const lang = root.lang === "es" ? "es" : "en";
const hubPath = lang === "es" ? "/es/" : "/";

// The page is static: keep the footer year current.
const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

// --- Sound toggle (navbar) -------------------------------------------------
const soundButtons = document.querySelectorAll<HTMLButtonElement>("[data-sound-toggle]");
const syncSound = () =>
    soundButtons.forEach((b) => b.setAttribute("aria-pressed", String(soundEnabled())));
syncSound();
soundButtons.forEach((b) => b.addEventListener("click", () => setSound(!soundEnabled())));
document.addEventListener("sound-change", syncSound);

// --- Language switch: remember the choice (Netlify reads nf_lang on "/") ----
document.querySelectorAll<HTMLAnchorElement>("[data-lang-switch]").forEach((a) =>
    a.addEventListener("click", () => {
        const next = a.hreflang;
        document.cookie = `nf_lang=${next}; path=/; max-age=31536000; samesite=lax`;
        try {
            localStorage.setItem("portfolio-lang", next);
        } catch {
            /* ignore */
        }
    }),
);

// --- 8-bit blip when moving between places --------------------------------
document.addEventListener("click", (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[data-place]");
    if (link) playSfx(link.dataset.place === "hub" ? "back" : "open");
});

// --- Esc goes back to the map (unless a dialog or the mobile menu handles it) ----
if (!isHub) {
    window.addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || e.defaultPrevented) return;
        if (document.querySelector("dialog[open], #mobile-menu:not([hidden])")) return;
        playSfx("back");
        location.href = hubPath;
    });
}

// --- Old hash links (#/about) typed on an already open map ----------------------
// (a fresh load is redirected by the inline script in <head> before paint).
if (isHub) {
    window.addEventListener("hashchange", () => {
        const id = location.hash.replace(/^#\/?/, "").split(/[/?]/)[0];
        const card = id && document.querySelector<HTMLAnchorElement>(`[data-menu-item][data-place="${id}"]`);
        if (card) location.replace(card.href);
    });
}

// --- Back on the map: focus the place we just left, like a game menu ----------
if (isHub && document.referrer) {
    try {
        const from = new URL(document.referrer);
        const card =
            from.origin === location.origin &&
            from.pathname !== location.pathname &&
            document.querySelector<HTMLElement>(`[data-menu-item][href="${from.pathname}"]`);
        if (card) {
            card.focus({ preventScroll: true });
            card.scrollIntoView({ block: "center", behavior: "instant" });
        }
    } catch {
        /* invalid referrer */
    }
}
