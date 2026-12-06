import React, { useState } from "react";
import clsx from "clsx";
import InfoSection, { useIsFullView } from "../components/InfoSection";
import PixelIcon from "../components/PixelIcon";
import useLanguageStore from "../store/languageStore";
import useTypewriter from "../hooks/useTypewriter";
import { aboutInfo } from "../utils/aboutInfo";
import { playSfx } from "../utils/sfx";
import profileImg from "../assets/images/profile.webp";

const text = {
    en: {
        title: "About me",
        next: "Next",
        prev: "Back",
        restart: "Start over",
        showAll: "Show all the text",
        showDialog: "Back to the dialog",
        hint: "Tap the dialog to skip the animation.",
        page: (n, total) => `Page ${n} of ${total}`,
    },
    es: {
        title: "Sobre mí",
        next: "Siguiente",
        prev: "Atrás",
        restart: "Volver a empezar",
        showAll: "Mostrar todo el texto",
        showDialog: "Volver al diálogo",
        hint: "Toca el diálogo para saltar la animación.",
        page: (n, total) => `Página ${n} de ${total}`,
    },
};

const Portrait = ({ className = "" }) => (
    <img
        className={clsx(
            "object-cover border-[length:var(--px)] border-px-honey bg-px-dusk",
            className,
        )}
        src={profileImg}
        alt=""
        draggable="false"
    />
);

/** RPG dialog box: Victor talks, one page at a time. */
const Dialog = ({ lang, onShowAll }) => {
    const t = text[lang];
    const [page, setPage] = useState(0);
    const total = aboutInfo.length;
    const current = aboutInfo[page][lang];
    const { visible, done, finish } = useTypewriter(current);
    const isLast = page === total - 1;

    const next = () => {
        playSfx("text");
        if (!done) return finish();
        setPage((p) => (isLast ? 0 : p + 1));
    };

    return (
        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] items-start">
            <figure className="pixel-frame overflow-hidden" aria-hidden="true">
                <img
                    className="w-full aspect-[4/3] object-cover"
                    src={aboutInfo[page].image}
                    alt=""
                    draggable="false"
                />
            </figure>

            <div className="pixel-frame pixel-frame--dark p-4 sm:p-5">
                <div className="flex items-center gap-3 mb-3">
                    <Portrait className="w-12 h-12 sm:w-14 sm:h-14" />
                    <p className="font-pixel text-xl text-px-honey">Victor</p>
                    <p className="ml-auto font-pixel text-sm text-px-cream/80">
                        {page + 1}/{total}
                    </p>
                </div>

                {/* The typed text is visual only; screen readers get the full page at once. */}
                <button
                    type="button"
                    onClick={next}
                    className="relative block w-full min-h-[9.5rem] sm:min-h-[8rem] text-left leading-relaxed text-px-paper cursor-pointer"
                    aria-label={done ? t.next : t.hint}
                    aria-describedby="about-hint"
                >
                    <span aria-hidden="true">{visible}</span>
                    {done && (
                        <span
                            className="absolute right-0 bottom-0 font-pixel text-px-honey animate-blink"
                            aria-hidden="true"
                        >
                            ▼
                        </span>
                    )}
                </button>
                <p className="sr-only" aria-live="polite">
                    {t.page(page + 1, total)}. {current}
                </p>
                <p id="about-hint" className="sr-only">
                    {t.hint}
                </p>

                <div className="flex flex-wrap items-center gap-2 mt-4">
                    <button
                        type="button"
                        className="pixel-btn pixel-btn--ghost text-sm"
                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                        disabled={page === 0}
                    >
                        <span aria-hidden="true">◀</span> {t.prev}
                    </button>
                    <button
                        type="button"
                        className="pixel-btn text-sm"
                        onClick={() => setPage((p) => (isLast ? 0 : p + 1))}
                    >
                        {isLast ? t.restart : t.next} <span aria-hidden="true">▶</span>
                    </button>
                    <button
                        type="button"
                        className="ml-auto underline underline-offset-4 decoration-2 text-sm text-px-cream hover:text-px-honey min-h-[44px]"
                        onClick={onShowAll}
                    >
                        {t.showAll}
                    </button>
                </div>
            </div>
        </div>
    );
};

/** Every paragraph at once: for the full view, or when the visitor prefers reading. */
const AllText = ({ lang }) => (
    <ol className="grid gap-5">
        {aboutInfo.map((info, i) => (
            <li
                key={i}
                className={clsx(
                    "grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-center",
                    i % 2 === 1 &&
                        "sm:[&>*:first-child]:order-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
                )}
            >
                <img
                    className="pixel-frame w-full aspect-[4/3] object-cover"
                    src={info.image}
                    alt=""
                    draggable="false"
                    loading="lazy"
                />
                <p className="leading-relaxed">{info[lang]}</p>
            </li>
        ))}
    </ol>
);

const AboutMe = () => {
    const lang = useLanguageStore((s) => s.lang);
    const fullView = useIsFullView();
    const [showAll, setShowAll] = useState(false);
    const t = text[lang];

    return (
        <InfoSection
            title={
                <>
                    {t.title}{" "}
                    <PixelIcon name="cabin" className="inline-block w-7 h-7 -mt-1" />
                </>
            }
            customId="about"
        >
            <PixelIcon
                name="sprout"
                className="absolute top-3 right-4 w-10 h-10 sm:w-12 sm:h-12"
            />
            {fullView || showAll ? (
                <>
                    <AllText lang={lang} />
                    {!fullView && (
                        <button
                            type="button"
                            className="pixel-btn text-sm mt-5"
                            onClick={() => setShowAll(false)}
                        >
                            <span aria-hidden="true">◀</span> {t.showDialog}
                        </button>
                    )}
                </>
            ) : (
                <Dialog lang={lang} onShowAll={() => setShowAll(true)} />
            )}
        </InfoSection>
    );
};

export default AboutMe;
