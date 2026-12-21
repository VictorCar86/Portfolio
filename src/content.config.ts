import { defineCollection } from "astro:content";
import { z } from "astro/zod";
// @ts-expect-error: plain JS module, validated by hand for friendly build errors.
import { DEFAULT_FILE, loadExperience, validateExperience } from "./lib/experience.mjs";

/*
 * Work experience, resolved once per build. Source, first match wins:
 *   1. EXPERIENCE_URL  - URL of a JSON file (e.g. a raw GitHub Gist).
 *   2. EXPERIENCE_JSON - the JSON itself, pasted into the environment variable.
 *   3. src/data/experience.json - default copy kept in the repo.
 * Bad data fails the build, so on Netlify the last good deploy stays online.
 */
const text = z.object({ title: z.string(), description: z.string() });

const experience = defineCollection({
    loader: {
        name: "portfolio-experience",
        load: async ({ store, logger, parseData, generateDigest, watcher }) => {
            // Netlify env vars (process.env) and local .env files (import.meta.env).
            const env = { ...import.meta.env, ...process.env };
            const sync = async () => {
                const { source, jobs } = await loadExperience(env);
                const valid = validateExperience(jobs) as Record<string, unknown>[];
                logger.info(`${valid.length} jobs from ${source}`);
                store.clear();
                for (const [i, job] of valid.entries()) {
                    const id = String(i);
                    const data = await parseData({ id, data: job });
                    store.set({ id, data, digest: generateDigest(data) });
                }
                return source;
            };

            const source = await sync();
            // Reload on edit in dev.
            if (source.endsWith(".json") && watcher) {
                watcher.add(DEFAULT_FILE);
                watcher.on("change", (file) => {
                    if (file === DEFAULT_FILE) sync().catch((e) => logger.error(e.message));
                });
            }
        },
    },
    schema: z.object({
        company: z.string(),
        url: z.string().optional(),
        start: z.string(),
        end: z.string(),
        en: text,
        es: text,
        images: z.array(
            z.object({
                src: z.string(),
                title: z.string(),
                choosable: z.boolean(),
                expanded: z.boolean(),
            }),
        ),
    }),
});

export const collections = { experience };
