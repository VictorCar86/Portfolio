import { getRelativeLocaleUrl } from "astro:i18n";

export const languages = ["en", "es"] as const;
export type Lang = (typeof languages)[number];

export const SITE = "Victor Carreño";

/** Ids of the places of the village (one page each) plus the "read all" page. */
export const sectionIds = ["about", "experience", "projects", "skills", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];
export type PageId = SectionId | "all";
export const HUB = "hub";
export type ViewId = PageId | typeof HUB;

type Place = { icon: string; label: string; place: string; hint: string };

/*
 * Each section of the portfolio is a "place" of the cozy village.
 */
export const places: Record<PageId, { icon: string } & Record<Lang, Omit<Place, "icon">>> = {
    about: {
        icon: "cabin",
        en: { label: "About me", place: "The Cabin", hint: "Who I am" },
        es: { label: "Sobre mí", place: "La Cabaña", hint: "Quién soy" },
    },
    experience: {
        icon: "hammer",
        en: { label: "Experience", place: "The Workshop", hint: "Quest log" },
        es: { label: "Experiencia", place: "El Taller", hint: "Diario de misiones" },
    },
    projects: {
        icon: "scroll",
        en: { label: "Projects", place: "Notice Board", hint: "Things I built" },
        es: { label: "Proyectos", place: "El Tablón", hint: "Lo que he construido" },
    },
    skills: {
        icon: "chest",
        en: { label: "Skills", place: "Inventory", hint: "Tools & languages" },
        es: { label: "Habilidades", place: "Inventario", hint: "Herramientas e idiomas" },
    },
    contact: {
        icon: "letter",
        en: { label: "Contact", place: "Mailbox", hint: "Say hi" },
        es: { label: "Contacto", place: "El Buzón", hint: "Escríbeme" },
    },
    /** "Read everything" mode for recruiters in a hurry. */
    all: {
        icon: "book",
        en: { label: "Full view", place: "Read all", hint: "Every section on one page" },
        es: {
            label: "Ver todo",
            place: "Leer todo",
            hint: "Todas las secciones en una página",
        },
    },
};

export const pageIds: PageId[] = [...sectionIds, "all"];

/** "/about/", "/es/about/", "/" or "/es/". */
export const pathFor = (lang: Lang, id: ViewId) =>
    getRelativeLocaleUrl(lang, id === HUB ? "" : id);

export const otherLang = (lang: Lang): Lang => (lang === "en" ? "es" : "en");

/** Strings shared by the page shell (navbar, map, footer...). */
export const ui = {
    en: {
        main: "Main",
        map: "Village map",
        skip: "Skip to content",
        back: "Back to map",
        escBack: "[Esc] back",
        next: "Next:",
        sound: "8-bit sound effects",
        switchLang: "ES: cambiar a español",
        menu: "Menu",
        madeWith: "made with",
        love: "love",
        fullTitle: "Victor Carreño · Full view",
        hello: "Hi, traveler! I'm",
        role: "Software Developer",
        newTab: "(opens in a new tab)",
        whereTo: "Where to, traveler?",
        mapHelp: "Use the arrow keys to move between places and Enter to visit one.",
        shakeLeaf: "Shake the maple leaf",
        close: "Close",
        description:
            "Victor Carreño - Software Developer portfolio. Experience, projects and skills.",
        notFound: "This path leads nowhere, traveler.",
    },
    es: {
        main: "Principal",
        map: "Mapa del pueblo",
        skip: "Saltar al contenido",
        back: "Volver al mapa",
        escBack: "[Esc] volver",
        next: "Siguiente:",
        sound: "Efectos de sonido 8-bit",
        switchLang: "EN: switch to English",
        menu: "Menú",
        madeWith: "hecho con",
        love: "cariño",
        fullTitle: "Victor Carreño · Vista completa",
        hello: "¡Hola, viajero! Soy",
        role: "Desarrollador de Software",
        newTab: "(se abre en otra pestaña)",
        whereTo: "¿A dónde vamos, viajero?",
        mapHelp: "Usa las flechas para moverte entre lugares y Enter para visitar uno.",
        shakeLeaf: "Sacudir la hoja de arce",
        close: "Cerrar",
        description:
            "Victor Carreño - Portafolio de Desarrollador de Software. Experiencia, proyectos y habilidades.",
        notFound: "Este camino no lleva a ninguna parte, viajero.",
    },
} satisfies Record<Lang, Record<string, string>>;

export const socials = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/victorcar86/" },
    { name: "GitHub", href: "https://github.com/VictorCar86" },
] as const;
