import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { experiencePlugin } from "./scripts/experience.mjs";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
    // Netlify env vars + local .env files ("" also loads names without VITE_).
    const env = loadEnv(mode, process.cwd(), "");
    return {
        plugins: [react(), experiencePlugin(env)],
        server: {
            port: 3005,
        },
        build: {
            outDir: "dist",
            assetsDir: "assets",
        },
    };
});
