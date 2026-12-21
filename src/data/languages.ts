/* Spoken languages shown in the inventory ("hearts" on the A1–C2 scale). */
export const CEFR = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const spokenLanguages = {
    en: [
        { name: "English", level: "B2", label: "Intermediate", filled: 4, flag: "uk" },
        { name: "Spanish", level: null, label: "Native", filled: 6, flag: "es" },
    ],
    es: [
        { name: "Inglés", level: "B2", label: "Intermedio", filled: 4, flag: "uk" },
        { name: "Español", level: null, label: "Nativo", filled: 6, flag: "es" },
    ],
};

export const cefrLabel = {
    en: (name: string, level: string | null, label: string) =>
        level ? `${name}: ${label} (${level} on the A1–C2 scale)` : `${name}: ${label}`,
    es: (name: string, level: string | null, label: string) =>
        level ? `${name}: ${label} (${level} en la escala A1–C2)` : `${name}: ${label}`,
};
