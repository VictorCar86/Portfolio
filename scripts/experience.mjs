import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

/*
 * Work experience data, resolved once at build time and inlined in the bundle
 * (no request, no loading state for visitors).
 *
 * Source, first match wins:
 *   1. EXPERIENCE_URL  - URL of a JSON file (e.g. a raw GitHub Gist), fetched at build.
 *   2. EXPERIENCE_JSON - the JSON itself, pasted into the environment variable.
 *   3. src/data/experience.json - default copy kept in the repo.
 *
 * Bad data fails the build with a clear message, so on Netlify the last good
 * deploy stays online instead of publishing a broken page.
 */

const VIRTUAL_ID = "virtual:experience";
const RESOLVED_ID = "\0" + VIRTUAL_ID;
const DEFAULT_FILE = fileURLToPath(
    new URL("../src/data/experience.json", import.meta.url),
);
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const fail = (where, message) => {
    throw new Error(`[experience] ${where}: ${message}`);
};

const isText = (value) => typeof value === "string" && value.trim() !== "";

const validDate = (value) => {
    if (!DATE.test(value)) return false;
    const [y, m, d] = value.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
};

export const validateExperience = (jobs) => {
    if (!Array.isArray(jobs) || jobs.length === 0)
        fail("root", "must be a non-empty array of jobs");

    return jobs.map((job, i) => {
        const where = `job #${i + 1}${isText(job?.company) ? ` (${job.company})` : ""}`;
        if (!job || typeof job !== "object") fail(where, "must be an object");
        if (!isText(job.company)) fail(where, '"company" is required');
        if (job.url !== undefined && !/^https?:\/\//.test(job.url))
            fail(where, '"url" must start with http:// or https://');
        if (!validDate(job.start))
            fail(where, '"start" must be a real date as YYYY-MM-DD');
        if (job.end !== "present" && !validDate(job.end))
            fail(where, '"end" must be YYYY-MM-DD or "present"');
        if (job.end !== "present" && job.end < job.start)
            fail(where, '"end" is before "start"');
        for (const lang of ["en", "es"]) {
            if (!isText(job[lang]?.title)) fail(where, `"${lang}.title" is required`);
            if (!isText(job[lang]?.description))
                fail(where, `"${lang}.description" is required`);
        }
        const images = job.images ?? [];
        if (!Array.isArray(images)) fail(where, '"images" must be an array');
        images.forEach((image, j) => {
            if (!/^https?:\/\//.test(image?.src ?? ""))
                fail(where, `image #${j + 1} needs an http(s) "src"`);
            if (!isText(image.title))
                fail(where, `image #${j + 1} needs a "title" (alt text)`);
        });

        return {
            company: job.company.trim(),
            url: job.url,
            start: job.start,
            end: job.end,
            en: job.en,
            es: job.es,
            images: images.map(({ src, title, choosable = false, expanded = false }) => ({
                src,
                title,
                choosable: Boolean(choosable),
                expanded: Boolean(expanded),
            })),
        };
    });
};

const parse = (text, source) => {
    try {
        return JSON.parse(text);
    } catch (error) {
        fail(source, `is not valid JSON (${error.message})`);
    }
};

export const loadExperience = async (env) => {
    if (isText(env.EXPERIENCE_URL)) {
        const response = await fetch(env.EXPERIENCE_URL, { cache: "no-store" }).catch(
            (error) =>
                fail(
                    "EXPERIENCE_URL",
                    `could not be fetched (${error.cause?.code || error.message})`,
                ),
        );
        if (!response.ok) fail("EXPERIENCE_URL", `answered ${response.status}`);
        return {
            source: "EXPERIENCE_URL",
            jobs: parse(await response.text(), "EXPERIENCE_URL"),
        };
    }
    if (isText(env.EXPERIENCE_JSON))
        return {
            source: "EXPERIENCE_JSON",
            jobs: parse(env.EXPERIENCE_JSON, "EXPERIENCE_JSON"),
        };
    const source = "src/data/experience.json";
    return { source, jobs: parse(await readFile(DEFAULT_FILE, "utf8"), source) };
};

/** Vite plugin exposing `import experience from "virtual:experience"`. */
export const experiencePlugin = (env) => ({
    name: "portfolio-experience",
    resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : null),
    async load(id) {
        if (id !== RESOLVED_ID) return null;
        const { source, jobs } = await loadExperience(env);
        const valid = validateExperience(jobs);
        this.info?.(`experience: ${valid.length} jobs from ${source}`);
        if (source.endsWith(".json")) this.addWatchFile(DEFAULT_FILE); // reload on edit in dev
        return `export default ${JSON.stringify(valid)};`;
    },
});
