import { lazy } from "react";

/*
 * Each section of the portfolio is a "place" of the cozy village.
 * Sections are lazy-loaded: the hub only downloads what it shows.
 */
export const routes = [
    {
        id: "about",
        icon: "cabin",
        en: { label: "About me", place: "The Cabin", hint: "Who I am" },
        es: { label: "Sobre mí", place: "La Cabaña", hint: "Quién soy" },
        Component: lazy(() => import("./containers/AboutMe")),
    },
    {
        id: "experience",
        icon: "hammer",
        en: { label: "Experience", place: "The Workshop", hint: "Quest log" },
        es: { label: "Experiencia", place: "El Taller", hint: "Diario de misiones" },
        Component: lazy(() => import("./containers/Experience")),
    },
    {
        id: "projects",
        icon: "scroll",
        en: { label: "Projects", place: "Notice Board", hint: "Things I built" },
        es: { label: "Proyectos", place: "El Tablón", hint: "Lo que he construido" },
        Component: lazy(() => import("./containers/Projects")),
    },
    {
        id: "skills",
        icon: "chest",
        en: { label: "Skills", place: "Inventory", hint: "Tools & languages" },
        es: { label: "Habilidades", place: "Inventario", hint: "Herramientas e idiomas" },
        Component: lazy(() => import("./containers/Skills")),
    },
    {
        id: "contact",
        icon: "letter",
        en: { label: "Contact", place: "Mailbox", hint: "Say hi" },
        es: { label: "Contacto", place: "El Buzón", hint: "Escríbeme" },
        Component: lazy(() => import("./containers/Contact")),
    },
];

/** "Read everything" mode for recruiters in a hurry. */
export const allRoute = {
    id: "all",
    icon: "book",
    en: { label: "Full view", place: "Read all", hint: "Every section on one page" },
    es: {
        label: "Ver todo",
        place: "Leer todo",
        hint: "Todas las secciones en una página",
    },
};

export const routeIds = [...routes.map((r) => r.id), allRoute.id];

export const findRoute = (id) =>
    id === allRoute.id ? allRoute : routes.find((r) => r.id === id);
