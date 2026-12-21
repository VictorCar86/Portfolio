# Portfolio

Personal portfolio built with Astro and Tailwind: static pages, a few kilobytes of JavaScript, English at `/` and Spanish at `/es/`.

```sh
bun install
bun run dev     # http://localhost:3005
bun run build
```

## Updating work experience (no commit needed)

The "Experience" section is read **at build time** and inlined in the page, so
visitors never wait for it. You can change it without touching the code:

1. In Netlify, go to *Site configuration → Environment variables* and set one of:
   - `EXPERIENCE_URL`: link to a JSON file you can edit anywhere, such as the
     "Raw" link of a GitHub Gist (use the link **without** the commit hash, so it
     always points to the latest version).
   - `EXPERIENCE_JSON`: the JSON itself.
2. Trigger a redeploy (*Deploys → Trigger deploy*), or call a build hook.

If neither variable is set, `src/data/experience.json` is used. Copy it as a
starting point. Each job looks like this:

```json
{
    "company": "Company name",
    "url": "https://www.linkedin.com/company/...",
    "start": "2025-01-11",
    "end": "present",
    "en": { "title": "Software Developer", "description": "..." },
    "es": { "title": "Desarrollador de Software", "description": "..." },
    "images": [
        { "src": "https://...", "title": "Alt text", "choosable": true, "expanded": false }
    ]
}
```

- `end` is a date or `"present"` for the current job. Jobs are sorted for you.
- `url` and `images` are optional. `choosable` images open in a viewer;
  `expanded` makes one span two columns.

The data is checked during the build. If something is wrong (a bad date, a
missing title, broken JSON), the build stops with a message naming the job and
the field, and Netlify keeps the previous version online.
