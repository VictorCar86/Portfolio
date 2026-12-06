import React, { useRef } from "react";
import Home from "./Home";
import PixelIcon from "../components/PixelIcon";
import useLanguageStore from "../store/languageStore";
import { routes, allRoute } from "../routes";
import { hrefFor } from "../hooks/useHashRoute";

/*
 * Arrow-key navigation like a game menu. Up/Down jump between rows of the
 * responsive grid (works for 1, 2 or 3 columns), Left/Right move in order.
 */
const moveFocus = (list, current, key) => {
    const items = [...list.querySelectorAll("[data-menu-item]")];
    const index = items.indexOf(current);
    if (index === -1) return null;

    if (key === "Home") return items[0];
    if (key === "End") return items[items.length - 1];
    if (key === "ArrowRight") return items[(index + 1) % items.length];
    if (key === "ArrowLeft") return items[(index - 1 + items.length) % items.length];

    const rect = (el) => el.getBoundingClientRect();
    const from = rect(current);
    const cx = from.left + from.width / 2;
    const down = key === "ArrowDown";
    const candidates = items.filter((el) => {
        const r = rect(el);
        return down ? r.top > from.top + 2 : r.top < from.top - 2;
    });
    if (!candidates.length) return items[down ? 0 : items.length - 1];
    const rowTop = down
        ? Math.min(...candidates.map((el) => rect(el).top))
        : Math.max(...candidates.map((el) => rect(el).top));
    const row = candidates.filter((el) => Math.abs(rect(el).top - rowTop) < 2);
    return row.reduce((best, el) => {
        const r = rect(el);
        const b = rect(best);
        return Math.abs(r.left + r.width / 2 - cx) < Math.abs(b.left + b.width / 2 - cx)
            ? el
            : best;
    });
};

const MenuItem = ({ route, lang, featured = false }) => {
    const t = route[lang];
    return (
        <li className="h-full">
            <a
                data-menu-item
                href={hrefFor(route.id)}
                className={`group pixel-frame flex items-center gap-4 h-full min-h-[88px] px-4 py-3
                    hover:-translate-y-0.5 focus-visible:-translate-y-0.5 transition-transform duration-100 ease-[steps(2,end)]
                    focus-visible:bg-px-cream hover:bg-px-cream ${featured ? "!bg-px-cream" : ""}`}
            >
                <span
                    className="w-4 shrink-0 font-pixel text-px-ember opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:animate-nudge-x group-focus-visible:animate-nudge-x"
                    aria-hidden="true"
                >
                    ▶
                </span>
                <PixelIcon
                    name={route.icon}
                    className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
                />
                <span className="min-w-0">
                    <span className="block font-pixel text-xl sm:text-2xl leading-tight text-px-ink">
                        {t.place}
                    </span>
                    <span className="block text-sm sm:text-base text-px-bark">
                        {t.label} · {t.hint}
                    </span>
                </span>
            </a>
        </li>
    );
};

const Hub = ({ headingRef }) => {
    const lang = useLanguageStore((s) => s.lang);
    const listRef = useRef(null);

    const onKeyDown = (e) => {
        if (
            !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(
                e.key,
            )
        )
            return;
        const next = moveFocus(listRef.current, document.activeElement, e.key);
        if (next) {
            e.preventDefault();
            next.focus();
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-[calc(var(--nav-h)+1.5rem)] pb-16 sm:pb-24">
            <div className="min-h-[min(60dvh,560px)] flex items-center justify-center">
                <Home headingRef={headingRef} />
            </div>

            <section aria-labelledby="map-title" className="mt-8 sm:mt-10">
                <div className="pixel-frame pixel-frame--dark inline-block px-4 py-2 mb-5">
                    <h2
                        id="map-title"
                        className="font-pixel text-xl sm:text-2xl text-px-honey"
                    >
                        {lang === "en"
                            ? "Where to, traveler?"
                            : "¿A dónde vamos, viajero?"}
                    </h2>
                </div>
                <p id="map-help" className="sr-only">
                    {lang === "en"
                        ? "Use the arrow keys to move between places and Enter to visit one."
                        : "Usa las flechas para moverte entre lugares y Enter para visitar uno."}
                </p>
                <ul
                    ref={listRef}
                    onKeyDown={onKeyDown}
                    aria-describedby="map-help"
                    className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {routes.map((r) => (
                        <MenuItem key={r.id} route={r} lang={lang} />
                    ))}
                    <MenuItem route={allRoute} lang={lang} featured />
                </ul>
            </section>
        </div>
    );
};

export default Hub;
