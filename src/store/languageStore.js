import { create } from "zustand";
import { devtools } from "zustand/middleware";

const STORAGE_KEY = "portfolio-lang";

const getInitial = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === "en" || saved === "es") return saved;
    } catch {
        // Storage can be unavailable (private mode); fall back to the browser language.
    }
    return (navigator.language || "en-US").includes("es") ? "es" : "en";
};

const useLanguageStore = create(
    devtools((set) => ({
        lang: getInitial(),
        setLang: (lang) => set({ lang }),
        toggle: () => set((state) => ({ lang: state.lang === "en" ? "es" : "en" })),
    })),
);

// Keep <html lang> and the saved preference in sync with the store.
const applyLang = (lang) => {
    document.documentElement.lang = lang;
    try {
        localStorage.setItem(STORAGE_KEY, lang);
    } catch {
        /* ignore */
    }
};
applyLang(useLanguageStore.getState().lang);
useLanguageStore.subscribe((state, prev) => {
    if (state.lang !== prev.lang) applyLang(state.lang);
});

export default useLanguageStore;
