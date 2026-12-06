import React, { useContext, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import InfoSection, {
    SectionHeadingContext,
    useIsFullView,
} from "../components/InfoSection";
import ToolBanner from "../components/ToolBanner";
import PixelIcon from "../components/PixelIcon";
import UKFlagIcon from "../components/Icons/UKFlagIcon";
import SpainIcon from "../assets/images/spain.webp";
import useLanguageStore from "../store/languageStore";
import { tools } from "../utils/toolsList";
import { pixelRainSides, preloadSprites } from "../utils/pixelBurst";

const text = {
    en: {
        title: "Skills",
        intro: "My inventory: the tools I use most to design and build efficient, functional web apps.",
        tabs: "Inventory categories",
        languages: "Languages",
        slotHint: "Click for a surprise",
        mushroom: "Surprise mushroom",
        items: (n) => `${n} items`,
        langs: [
            {
                name: "English",
                level: "B2",
                label: "Intermediate",
                filled: 4,
                Flag: "uk",
            },
            { name: "Spanish", level: null, label: "Native", filled: 6, Flag: "es" },
        ],
        cefr: (name, level, label) =>
            level
                ? `${name}: ${label} (${level} on the A1–C2 scale)`
                : `${name}: ${label}`,
    },
    es: {
        title: "Habilidades",
        intro: "Mi inventario: las herramientas que más uso para diseñar y construir aplicaciones web eficientes y funcionales.",
        tabs: "Categorías del inventario",
        languages: "Idiomas",
        slotHint: "Pulsa para una sorpresa",
        mushroom: "Seta sorpresa",
        items: (n) => `${n} objetos`,
        langs: [
            {
                name: "Inglés",
                level: "B2",
                label: "Intermedio",
                filled: 4,
                Flag: "uk",
            },
            { name: "Español", level: null, label: "Nativo", filled: 6, Flag: "es" },
        ],
        cefr: (name, level, label) =>
            level
                ? `${name}: ${label} (${level} en la escala A1–C2)`
                : `${name}: ${label}`,
    },
};

const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];

const Inventory = ({ items, hint }) => (
    <ul className="grid gap-2 sm:gap-3 grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] sm:grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))]">
        {items.map((tool) => (
            <li key={tool.name}>
                <ToolBanner
                    className={tool.className}
                    icon={tool.icon}
                    name={tool.name}
                    styles={tool.styles}
                    hint={hint}
                />
            </li>
        ))}
    </ul>
);

const Languages = ({ t }) => (
    <ul className="grid gap-4 sm:grid-cols-2">
        {t.langs.map((l) => (
            <li
                key={l.name}
                className="flex items-center gap-4 p-3 bg-px-cream border-[length:var(--px)] border-px-ink"
            >
                <span
                    className="w-14 h-14 shrink-0 overflow-hidden border-[length:var(--px)] border-px-ink bg-px-paper"
                    aria-hidden="true"
                >
                    {l.Flag === "uk" ? (
                        <UKFlagIcon />
                    ) : (
                        <img
                            className="w-full h-full object-cover"
                            src={SpainIcon}
                            alt=""
                        />
                    )}
                </span>
                <div className="min-w-0">
                    <p className="font-pixel text-xl">{l.name}</p>
                    <p className="sr-only">{t.cefr(l.name, l.level, l.label)}</p>
                    <div className="flex items-center gap-2" aria-hidden="true">
                        <span className="flex gap-1">
                            {CEFR.map((c, i) => (
                                <PixelIcon
                                    key={c}
                                    name={i < l.filled ? "heart" : "heartEmpty"}
                                    className="w-5 h-5"
                                />
                            ))}
                        </span>
                    </div>
                    <p className="text-sm text-px-bark" aria-hidden="true">
                        {l.level ? `${l.level} · ${l.label}` : l.label}
                    </p>
                </div>
            </li>
        ))}
    </ul>
);

const Skills = () => {
    const lang = useLanguageStore((s) => s.lang);
    const t = text[lang];
    const fullView = useIsFullView();
    const { level } = useContext(SectionHeadingContext);
    const SubHeading = `h${(level || 1) + 1}`;
    const [active, setActive] = useState(0);
    const tabRefs = useRef([]);

    useEffect(() => preloadSprites(["mushroom"]), []);

    const categories = [
        {
            id: "frontend",
            label: "Frontend",
            icon: "chest",
            content: <Inventory items={tools.frontend} hint={t.slotHint} />,
            count: tools.frontend.length,
        },
        {
            id: "backend",
            label: "Backend",
            icon: "chest",
            content: <Inventory items={tools.backend} hint={t.slotHint} />,
            count: tools.backend.length,
        },
        {
            id: "languages",
            label: t.languages,
            icon: "scroll",
            content: <Languages t={t} />,
            count: t.langs.length,
        },
    ];

    // Tabs pattern: arrows move between tabs, Home/End jump to the ends.
    const onTabKey = (e) => {
        const keys = { ArrowRight: 1, ArrowLeft: -1 };
        let next = null;
        if (e.key in keys)
            next = (active + keys[e.key] + categories.length) % categories.length;
        if (e.key === "Home") next = 0;
        if (e.key === "End") next = categories.length - 1;
        if (next === null) return;
        e.preventDefault();
        setActive(next);
        tabRefs.current[next]?.focus();
    };

    return (
        <InfoSection
            title={
                <>
                    {t.title}{" "}
                    <PixelIcon name="chest" className="inline-block w-7 h-7 -mt-1" />
                </>
            }
            customId="skills"
        >
            <button
                type="button"
                className="absolute top-2 right-3 p-1 transition-transform duration-150 ease-[steps(2,end)] hover:-translate-y-1 hover:rotate-6"
                onClick={() => pixelRainSides(["mushroom"])}
                aria-label={t.mushroom}
            >
                <PixelIcon name="mushroom" className="w-10 h-10 sm:w-12 sm:h-12" />
            </button>

            <p className="relative max-w-xl mb-5 pr-12">{t.intro}</p>

            {fullView ? (
                <div className="grid gap-6">
                    {categories.map((c) => (
                        <div key={c.id}>
                            <SubHeading className="font-pixel text-xl mb-3">
                                {c.label}
                            </SubHeading>
                            {c.content}
                        </div>
                    ))}
                </div>
            ) : (
                <>
                    <div
                        role="tablist"
                        aria-label={t.tabs}
                        className="flex flex-wrap gap-x-1 gap-y-2 mb-[calc(var(--px)*-1)] relative z-10"
                        onKeyDown={onTabKey}
                    >
                        {categories.map((c, i) => (
                            <button
                                key={c.id}
                                ref={(el) => (tabRefs.current[i] = el)}
                                id={`tab-${c.id}`}
                                role="tab"
                                type="button"
                                aria-selected={active === i}
                                aria-controls={`panel-${c.id}`}
                                tabIndex={active === i ? 0 : -1}
                                onClick={() => setActive(i)}
                                className={clsx(
                                    "inline-flex items-center gap-2 min-h-[44px] px-3 sm:px-4 font-pixel text-base sm:text-lg border-[length:var(--px)] border-px-ink",
                                    active === i
                                        ? "bg-px-night text-px-honey border-b-px-night"
                                        : "bg-px-cream text-px-bark hover:bg-px-paper",
                                )}
                            >
                                <PixelIcon name={c.icon} className="w-5 h-5" />
                                {c.label}
                                <span className="text-xs opacity-80" aria-hidden="true">
                                    ×{c.count}
                                </span>
                            </button>
                        ))}
                    </div>
                    {categories.map((c, i) => (
                        <div
                            key={c.id}
                            id={`panel-${c.id}`}
                            role="tabpanel"
                            aria-labelledby={`tab-${c.id}`}
                            hidden={active !== i}
                            tabIndex={0}
                            className={clsx(
                                "p-3 sm:p-4 bg-px-night border-[length:var(--px)] border-px-ink",
                                active !== i && "!hidden",
                            )}
                        >
                            <p className="sr-only">{t.items(c.count)}</p>
                            {c.content}
                        </div>
                    ))}
                </>
            )}
        </InfoSection>
    );
};

export default Skills;
