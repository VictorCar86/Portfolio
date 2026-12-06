import React, { useContext, useState } from "react";
import clsx from "clsx";
import { FaRegBuilding } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import InfoSection, {
    SectionHeadingContext,
    useIsFullView,
} from "../components/InfoSection";
import Modal from "../components/Modal";
import PixelIcon from "../components/PixelIcon";
import useModalStore from "../store/modalStore";
import useLanguageStore from "../store/languageStore";
import useMediaQuery from "../hooks/useMediaQuery";
import experience from "virtual:experience";

const text = {
    en: {
        title: "Experience",
        intro: "My quest log: the missions I have taken on so far.",
        active: "Active quest",
        done: "Completed",
        present: "Present",
        loot: "Loot",
        details: "Show quest details",
        months: (n) => (n === 1 ? "1 month" : `${n} months`),
        locale: "en-US",
        newTab: "(opens in a new tab)",
    },
    es: {
        title: "Experiencia",
        intro: "Mi diario de misiones: los encargos que he completado hasta ahora.",
        active: "Misión activa",
        done: "Completada",
        present: "Presente",
        loot: "Botín",
        details: "Ver detalles de la misión",
        months: (n) => (n === 1 ? "1 mes" : `${n} meses`),
        locale: "es-ES",
        newTab: "(se abre en otra pestaña)",
    },
};

// Dates come as "YYYY-MM-DD" or "present" (checked at build time).
// Built as a local date: new Date("YYYY-MM-DD") would be UTC and can slip a day.
const parseDate = (value) => {
    if (!value || value === "present") return null;
    const [yyyy, mm, dd] = value.split("-").map(Number);
    return new Date(yyyy, mm - 1, dd);
};

const formatDate = (value, t, monthStyle) => {
    const date = parseDate(value);
    if (!date) return t.present;
    return date.toLocaleString(t.locale, { month: monthStyle, year: "numeric" });
};

const monthsBetween = (start, end) => {
    const a = parseDate(start);
    const b = parseDate(end) || new Date();
    return Math.max(
        1,
        (b.getFullYear() - a.getFullYear()) * 12 + b.getMonth() - a.getMonth(),
    );
};

// Most recent first: active quests on top.
const quests = [...experience].sort(
    (a, b) => (parseDate(b.end) || Infinity) - (parseDate(a.end) || Infinity),
);

const StatusBadge = ({ active, t }) => (
    <span
        className={clsx(
            "self-start inline-flex items-center gap-1.5 px-2 py-0.5 font-pixel text-xs sm:text-sm uppercase tracking-wide",
            active ? "bg-px-honey text-px-ink" : "bg-px-moss text-px-paper",
        )}
    >
        <span className={clsx(active && "animate-blink")} aria-hidden="true">
            {active ? "●" : "✓"}
        </span>
        {active ? t.active : t.done}
    </span>
);

const Loot = ({ images, openModal, t }) => (
    <div>
        <p className="font-pixel text-px-wood mb-2">{t.loot}</p>
        <ul
            className="grid grid-cols-2 gap-2 sm:gap-3"
            style={{ gridAutoRows: "minmax(0, 120px)" }}
        >
            {images.map((image) => (
                <li
                    key={image.title}
                    className={clsx(
                        "relative overflow-hidden bg-px-cream border-[length:var(--px)] border-px-ink",
                        image.expanded && "col-span-2",
                    )}
                >
                    {image.choosable ? (
                        <>
                            <button
                                type="button"
                                className="group block w-full h-full"
                                onClick={() => openModal(image.title)}
                                aria-haspopup="dialog"
                            >
                                <img
                                    className={clsx(
                                        "w-full h-full object-cover transition-transform duration-150 ease-[steps(2,end)] group-hover:scale-105",
                                        image.expanded && "object-top",
                                    )}
                                    src={image.src}
                                    alt={image.title}
                                    draggable="false"
                                    loading="lazy"
                                />
                                <span
                                    className="absolute bottom-1 right-1 px-1.5 bg-px-ink text-px-honey font-pixel text-xs"
                                    aria-hidden="true"
                                >
                                    +
                                </span>
                            </button>
                            <Modal id={image.title} title={image.title}>
                                <img
                                    className="w-full"
                                    src={image.src}
                                    alt={image.title}
                                    draggable="false"
                                />
                            </Modal>
                        </>
                    ) : (
                        <img
                            className="w-full h-full object-cover"
                            src={image.src}
                            alt={image.title}
                            draggable="false"
                            loading="lazy"
                        />
                    )}
                </li>
            ))}
        </ul>
    </div>
);

const Quest = ({
    job,
    index,
    open,
    onToggle,
    collapsible,
    headingLevel,
    t,
    lang,
    monthStyle,
}) => {
    const openModal = useModalStore((s) => s.openModal);
    const active = !parseDate(job.end);
    const Heading = `h${headingLevel}`;
    const panelId = `quest-${index}`;
    const info = job[lang];

    const summary = (
        <span className="flex flex-col gap-1.5 text-left">
            <StatusBadge active={active} t={t} />
            <span className="font-pixel text-xl sm:text-2xl leading-tight text-px-ink">
                {info.title}
            </span>
            <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:text-base text-px-bark">
                <span className="inline-flex items-center gap-1.5">
                    <FaRegBuilding aria-hidden="true" /> {job.company}
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <IoMdTime aria-hidden="true" />
                    {formatDate(job.start, t, monthStyle)} –{" "}
                    {formatDate(job.end, t, monthStyle)}
                </span>
                <span className="font-pixel text-px-moss">
                    +{t.months(monthsBetween(job.start, job.end))} XP
                </span>
            </span>
        </span>
    );

    return (
        <li>
            <article className="pixel-frame">
                <Heading className="font-body text-base font-medium">
                    {collapsible ? (
                        <button
                            type="button"
                            aria-expanded={open}
                            aria-controls={panelId}
                            onClick={onToggle}
                            className="flex w-full items-start justify-between gap-3 p-4 sm:p-5 hover:bg-px-cream"
                        >
                            {summary}
                            <span
                                className={clsx(
                                    "mt-1 font-pixel text-px-wood transition-transform duration-150 ease-[steps(2,end)]",
                                    open && "rotate-90",
                                )}
                                aria-hidden="true"
                            >
                                ▶
                            </span>
                        </button>
                    ) : (
                        <div className="p-4 sm:p-5">{summary}</div>
                    )}
                </Heading>

                <div
                    id={panelId}
                    hidden={!open}
                    className={clsx(
                        "px-4 pb-5 sm:px-5 gap-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start",
                        open ? "grid" : "hidden",
                    )}
                >
                    <div>
                        <p className="leading-relaxed mb-3">{info.description}</p>
                        <a
                            className="inline-flex items-center gap-1.5 font-bold underline underline-offset-4 decoration-2 decoration-px-honey hover:text-px-wood min-h-[44px]"
                            href={job.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaRegBuilding aria-hidden="true" />
                            {job.company}
                            <span className="sr-only">{t.newTab}</span>
                        </a>
                    </div>
                    {job.images.length > 0 && (
                        <Loot images={job.images} openModal={openModal} t={t} />
                    )}
                </div>
            </article>
        </li>
    );
};

const Experience = () => {
    const lang = useLanguageStore((s) => s.lang);
    const t = text[lang];
    const fullView = useIsFullView();
    const { level } = useContext(SectionHeadingContext);
    const monthStyle = useMediaQuery("(min-width: 768px)") ? "long" : "short";
    // The active quest starts open; any number can be open at once.
    const [openSet, setOpenSet] = useState(() => new Set([0]));

    const toggle = (i) =>
        setOpenSet((prev) => {
            const next = new Set(prev);
            next.has(i) ? next.delete(i) : next.add(i);
            return next;
        });

    return (
        <InfoSection
            title={
                <>
                    {t.title}{" "}
                    <PixelIcon name="hammer" className="inline-block w-7 h-7 -mt-1" />
                </>
            }
            customId="experience"
        >
            <PixelIcon
                name="leaf"
                className="absolute top-3 right-4 w-10 h-10 sm:w-12 sm:h-12"
            />
            <p className="mb-5 max-w-xl">{t.intro}</p>
            <ol className="grid gap-5">
                {quests.map((job, i) => (
                    <Quest
                        key={job.company}
                        job={job}
                        index={i}
                        open={fullView || openSet.has(i)}
                        onToggle={() => toggle(i)}
                        collapsible={!fullView}
                        headingLevel={(level || 1) + 1}
                        t={t}
                        lang={lang}
                        monthStyle={monthStyle}
                    />
                ))}
            </ol>
        </InfoSection>
    );
};

export default Experience;
