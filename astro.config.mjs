// @ts-check
import { defineConfig, fontProviders } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
    site: "https://victorcarreno.netlify.app",
    // English lives at the root ("/about/"), Spanish under "/es/" ("/es/about/").
    i18n: {
        defaultLocale: "en",
        locales: ["en", "es"],
        routing: { prefixDefaultLocale: false },
    },
    // Fetch the next page while the visitor hovers or focuses a link.
    prefetch: { prefetchAll: true, defaultStrategy: "hover" },
    // Fonts are downloaded at build time and served from this site, with preload hints
    // and metric-matched fallbacks (no request to Google, less layout shift).
    fonts: [
        {
            provider: fontProviders.google(),
            name: "Outfit",
            cssVariable: "--font-outfit",
            weights: ["100 900"],
            styles: ["normal"],
            subsets: ["latin"],
            fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
        },
        {
            provider: fontProviders.google(),
            name: "Pixelify Sans",
            cssVariable: "--font-pixelify",
            weights: ["400 700"],
            styles: ["normal"],
            subsets: ["latin"],
            fallbacks: ["ui-monospace", "monospace"],
        },
    ],
    server: { port: 3005 },
});
