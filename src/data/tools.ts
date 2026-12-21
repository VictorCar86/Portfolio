/*
 * Inventory items. `icon` is a file in src/icons/; `className` styles the inline SVG
 * and `styles` gives the colors used for the particle burst when a slot is clicked.
 */
export type Tool = {
    name: string;
    icon: string;
    className?: string;
    styles?: { fill: string; background?: string };
};

export const tools: Record<"frontend" | "backend", Tool[]> = {
    frontend: [
        { name: "HTML5", icon: "html5" },
        { name: "CSS3", icon: "css3", className: "-sm:mx-1.5" },
        {
            name: "JavaScript",
            icon: "si-javascript",
            className: "fill-yellow-300 bg-black",
            styles: { fill: "#f7df1e", background: "#000000" },
        },
        {
            name: "TypeScript",
            icon: "si-typescript",
            className: "fill-blue-900 bg-white",
            styles: { fill: "#1e3a8a", background: "#ffffff" },
        },
        {
            name: "React",
            icon: "si-react",
            className: "fill-blue-400",
            styles: { fill: "#60a5fa" },
        },
        {
            name: "Next.js",
            icon: "si-nextdotjs",
            className: "fill-black bg-white rounded-full",
            styles: { fill: "#000000" },
        },
        { name: "Vue", icon: "vue", className: "-sm:mx-1.5" },
        {
            name: "Angular",
            icon: "si-angular",
            className: "fill-red-500",
            styles: { fill: "#dc2626" },
        },
        {
            name: "Redux",
            icon: "si-redux",
            className: "fill-purple-700",
            styles: { fill: "#7e22ce" },
        },
        {
            name: "Tailwind",
            icon: "si-tailwindcss",
            className: "fill-teal-500",
            styles: { fill: "#14b8a6" },
        },
        {
            name: "SASS",
            icon: "si-sass",
            className: "fill-pink-500 bg-white rounded-full -sm:mx-1.5",
            styles: { fill: "#ec4899" },
        },
    ],
    backend: [
        {
            name: "Node.js",
            icon: "si-nodedotjs",
            className: "fill-green-700",
            styles: { fill: "#15803d" },
        },
        {
            name: "Express",
            icon: "si-express",
            className: "fill-black",
            styles: { fill: "#000000" },
        },
        {
            name: "Prisma",
            icon: "si-prisma",
            className: "fill-black",
            styles: { fill: "#000000" },
        },
        { name: "Python", icon: "python" },
        {
            name: "FastAPI",
            icon: "si-fastapi",
            className: "fill-teal-500 bg-white rounded-full",
            styles: { fill: "#14b8a6" },
        },
        {
            name: "Django",
            icon: "si-django",
            className: "fill-emerald-800",
            styles: { fill: "#065f46" },
        },
        { name: "PostgreSQL", icon: "postgresql" },
        {
            name: "SQLite",
            icon: "si-sqlite",
            className: "fill-blue-600",
            styles: { fill: "#2563eb" },
        },
        {
            name: "MongoDB",
            icon: "si-mongodb",
            className: "fill-green-500",
            styles: { fill: "#16a34a" },
        },
        {
            name: "Docker",
            icon: "si-docker",
            className: "fill-blue-500",
            styles: { fill: "#3b82f6" },
        },
        { name: "AWS", icon: "aws" },
    ],
};
