import React, { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { MdOutlineLanguage, MdVolumeOff, MdVolumeUp } from "react-icons/md";
import { useSoundStore } from "../utils/sfx";
import useLanguageStore from "../store/languageStore";
import { routes, allRoute } from "../routes";
import { HUB, hrefFor } from "../hooks/useHashRoute";
import PixelIcon from "../components/PixelIcon";

const SoundButton = ({ className = "" }) => {
    const lang = useLanguageStore((s) => s.lang);
    const enabled = useSoundStore((s) => s.enabled);
    const toggle = useSoundStore((s) => s.toggle);
    const Icon = enabled ? MdVolumeUp : MdVolumeOff;
    return (
        <button
            className={clsx("pixel-btn pixel-btn--ghost text-sm", className)}
            type="button"
            onClick={toggle}
            aria-pressed={enabled}
            aria-label={lang === "en" ? "8-bit sound effects" : "Efectos de sonido 8-bit"}
            title={lang === "en" ? "8-bit sound effects" : "Efectos de sonido 8-bit"}
        >
            <Icon className="w-5 h-5" aria-hidden="true" />
        </button>
    );
};

const LangButton = ({ className = "" }) => {
    const lang = useLanguageStore((s) => s.lang);
    const toggleLang = useLanguageStore((s) => s.toggle);
    const next = lang === "en" ? "ES" : "EN";
    return (
        <button
            className={clsx("pixel-btn pixel-btn--ghost text-sm", className)}
            type="button"
            onClick={toggleLang}
            aria-label={`${next}: ${lang === "en" ? "cambiar a español" : "switch to English"}`}
        >
            <MdOutlineLanguage className="w-5 h-5" aria-hidden="true" />
            <span>{next}</span>
        </button>
    );
};

const Navbar = ({ route }) => {
    const lang = useLanguageStore((s) => s.lang);
    const [open, setOpen] = useState(false);
    const menuButtonRef = useRef(null);
    const panelRef = useRef(null);

    // Close the mobile menu whenever the view changes.
    useEffect(() => setOpen(false), [route]);

    useEffect(() => {
        if (!open) return;
        document.body.style.overflow = "hidden";
        panelRef.current?.querySelector("a")?.focus();
        const onKey = (e) => {
            if (e.key === "Escape") {
                setOpen(false);
                menuButtonRef.current?.focus();
            }
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const links = [...routes, allRoute];

    return (
        <nav
            className="fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] bg-px-night/95 text-px-paper border-b-[length:var(--px)] border-px-ink"
            aria-label={lang === "en" ? "Main" : "Principal"}
        >
            <div className="flex items-center justify-between h-full max-w-6xl mx-auto px-3 sm:px-5">
                <a
                    href={hrefFor(HUB)}
                    className="flex items-center gap-2 min-h-[44px] font-pixel text-lg text-px-honey"
                    aria-current={route === HUB ? "page" : undefined}
                >
                    <PixelIcon name="cabin" className="w-7 h-7" />
                    <span>
                        Victor<span className="text-px-paper">Car86</span>
                    </span>
                </a>

                {/* Desktop links */}
                <ul className="hidden lg:flex items-center gap-1 font-pixel">
                    {links.map((r) => (
                        <li key={r.id}>
                            <a
                                href={hrefFor(r.id)}
                                aria-current={route === r.id ? "page" : undefined}
                                className={clsx(
                                    "block px-3 py-2 border-b-[length:var(--px)] transition-colors",
                                    route === r.id
                                        ? "border-px-honey text-px-honey"
                                        : "border-transparent hover:text-px-honey",
                                )}
                            >
                                {r[lang].label}
                            </a>
                        </li>
                    ))}
                    <li className="ml-2">
                        <SoundButton className="!min-h-[36px] !py-1 !px-2" />
                    </li>
                    <li>
                        <LangButton className="!min-h-[36px] !py-1" />
                    </li>
                </ul>

                {/* Mobile controls */}
                <div className="flex items-center gap-2 lg:hidden">
                    <SoundButton className="!min-h-[40px] !min-w-[44px] !py-1 !px-2" />
                    <LangButton className="!min-h-[40px] !py-1 !px-2" />
                    <button
                        ref={menuButtonRef}
                        className="pixel-btn !min-h-[40px] !min-w-[44px] !px-2"
                        type="button"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={lang === "en" ? "Menu" : "Menú"}
                        onClick={() => setOpen((o) => !o)}
                    >
                        <span
                            className="font-pixel text-lg leading-none"
                            aria-hidden="true"
                        >
                            {open ? "✕" : "☰"}
                        </span>
                    </button>
                </div>
            </div>

            {open && (
                <div
                    id="mobile-menu"
                    ref={panelRef}
                    className="lg:hidden fixed inset-x-0 top-[var(--nav-h)] bottom-0 overflow-y-auto bg-px-night px-4 py-6 animate-pixel-pop"
                >
                    <ul className="grid gap-3 max-w-md mx-auto font-pixel">
                        <li>
                            <a
                                href={hrefFor(HUB)}
                                className="pixel-btn pixel-btn--ghost w-full !justify-start text-lg"
                                aria-current={route === HUB ? "page" : undefined}
                            >
                                <PixelIcon name="map" className="w-7 h-7" />
                                {lang === "en" ? "Village map" : "Mapa del pueblo"}
                            </a>
                        </li>
                        {links.map((r) => (
                            <li key={r.id}>
                                <a
                                    href={hrefFor(r.id)}
                                    aria-current={route === r.id ? "page" : undefined}
                                    className={clsx(
                                        "pixel-btn w-full !justify-start text-lg",
                                        route !== r.id && "pixel-btn--ghost",
                                    )}
                                >
                                    <PixelIcon name={r.icon} className="w-7 h-7" />
                                    {r[lang].label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
