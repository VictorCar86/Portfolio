import React, { Suspense, useEffect, useRef, useState } from "react";
import Navbar from "../containers/Navbar";
import Hub from "../containers/Hub";
import { SectionHeadingContext } from "../components/InfoSection";
import useHashRoute, { HUB, hrefFor, navigate } from "../hooks/useHashRoute";
import useLanguageStore from "../store/languageStore";
import { routes, findRoute } from "../routes";
import { playSfx } from "../utils/sfx";

const SITE = "Victor Carreño";

const Loading = ({ lang }) => (
    <div className="flex justify-center items-start min-h-[100dvh] py-20" role="status">
        <span className="pixel-frame pixel-frame--dark px-5 py-3 font-pixel text-lg text-px-honey">
            {lang === "en" ? "Loading" : "Cargando"}
            <span className="animate-blink" aria-hidden="true">
                ...
            </span>
        </span>
    </div>
);

/** Back to the map + a hint about the Esc shortcut. */
const BackBar = ({ lang }) => (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        <a href={hrefFor(HUB)} className="pixel-btn text-base">
            <span aria-hidden="true">◀</span>
            {lang === "en" ? "Back to map" : "Volver al mapa"}
        </a>
        <span
            className="hidden md:inline pixel-frame pixel-frame--dark px-2 py-1 font-pixel text-sm"
            aria-hidden="true"
        >
            {lang === "en" ? "[Esc] back" : "[Esc] volver"}
        </span>
    </div>
);

const SectionView = ({ route, lang, headingRef }) => {
    const { Component } = route;
    return (
        <div className="pt-[calc(var(--nav-h)+1.25rem)] pb-20">
            <BackBar lang={lang} />
            <SectionHeadingContext.Provider value={{ level: 1, ref: headingRef }}>
                <Suspense fallback={<Loading lang={lang} />}>
                    <Component />
                </Suspense>
            </SectionHeadingContext.Provider>
            <NextPlace current={route.id} lang={lang} />
        </div>
    );
};

/** "Read all" mode: every section in a row, for a quick scan. */
const AllView = ({ lang, headingRef }) => (
    <div className="pt-[calc(var(--nav-h)+1.25rem)] pb-20">
        <BackBar lang={lang} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-6">
            <h1
                ref={headingRef}
                tabIndex={-1}
                className="pixel-frame pixel-frame--dark inline-block px-4 py-2 font-pixel text-2xl sm:text-3xl text-px-honey"
            >
                {lang === "en"
                    ? "Victor Carreño · Full view"
                    : "Victor Carreño · Vista completa"}
            </h1>
        </div>
        <SectionHeadingContext.Provider value={{ level: 2, ref: null }}>
            <Suspense fallback={<Loading lang={lang} />}>
                {routes.map(({ id, Component }) => (
                    <Component key={id} />
                ))}
            </Suspense>
        </SectionHeadingContext.Provider>
    </div>
);

const NextPlace = ({ current, lang }) => {
    const index = routes.findIndex((r) => r.id === current);
    const next = routes[(index + 1) % routes.length];
    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex justify-end">
            <a href={hrefFor(next.id)} className="pixel-btn text-base">
                {lang === "en" ? "Next:" : "Siguiente:"} {next[lang].place}
                <span aria-hidden="true">▶</span>
            </a>
        </div>
    );
};

const MainPage = () => {
    const route = useHashRoute();
    const lang = useLanguageStore((s) => s.lang);
    const headingRef = useRef(null);
    const [announcement, setAnnouncement] = useState("");
    const isFirstRender = useRef(true);
    const previousRoute = useRef(route);

    const current = route === HUB ? null : findRoute(route);
    const viewTitle = current
        ? current[lang].label
        : lang === "en"
          ? "Village map"
          : "Mapa del pueblo";

    useEffect(() => {
        document.title = current ? `${viewTitle} · ${SITE}` : `${SITE} - Portfolio`;
    }, [viewTitle, current]);

    // On every navigation: start at the top, move focus to the new heading and announce it.
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        const from = previousRoute.current;
        previousRoute.current = route;
        setAnnouncement(viewTitle);
        playSfx(route === HUB ? "back" : "open");

        // Back on the map: return focus to the place we just left, like a game menu.
        const placeCard =
            route === HUB &&
            document.querySelector(`[data-menu-item][href="${hrefFor(from)}"]`);
        if (placeCard) {
            placeCard.focus({ preventScroll: true });
            placeCard.scrollIntoView({ block: "center", behavior: "instant" });
            return;
        }

        window.scrollTo({ top: 0, behavior: "instant" });
        let tries = 0;
        // Lazy sections mount after Suspense resolves: retry until the heading exists.
        const id = setInterval(() => {
            if (headingRef.current || ++tries > 40) {
                headingRef.current?.focus({ preventScroll: true });
                clearInterval(id);
            }
        }, 50);
        return () => clearInterval(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [route]);

    // Esc goes back to the map (unless a dialog or the mobile menu is handling it).
    useEffect(() => {
        if (route === HUB) return;
        const onKey = (e) => {
            if (e.key !== "Escape" || e.defaultPrevented) return;
            if (document.querySelector("dialog[open], #mobile-menu")) return;
            navigate(HUB);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [route]);

    return (
        <>
            <a
                href="#main"
                onClick={(e) => {
                    e.preventDefault();
                    headingRef.current?.focus();
                }}
                className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] pixel-btn"
            >
                {lang === "en" ? "Skip to content" : "Saltar al contenido"}
            </a>
            <header>
                <Navbar route={route} />
            </header>
            <main
                id="main"
                key={route}
                className="screen-in overflow-x-clip sm:text-lg text-px-ink"
            >
                {route === HUB && <Hub headingRef={headingRef} />}
                {route === "all" && <AllView lang={lang} headingRef={headingRef} />}
                {current && route !== "all" && (
                    <SectionView route={current} lang={lang} headingRef={headingRef} />
                )}
            </main>
            <footer className="pb-6 text-center font-pixel text-sm text-px-cream">
                <p className="inline-block pixel-frame pixel-frame--dark px-4 py-2">
                    © {new Date().getFullYear()} {SITE} ·{" "}
                    {lang === "en" ? "made with" : "hecho con"}{" "}
                    <span aria-hidden="true">🍁</span>
                    <span className="sr-only">{lang === "en" ? "love" : "cariño"}</span>
                </p>
            </footer>
            <div className="sr-only" role="status" aria-live="polite">
                {announcement}
            </div>
        </>
    );
};

export default MainPage;
