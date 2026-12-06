import React, { useContext } from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import InfoSection, { SectionHeadingContext } from "../components/InfoSection";
import Modal from "../components/Modal";
import PixelIcon from "../components/PixelIcon";
import useModalStore from "../store/modalStore";
import useLanguageStore from "../store/languageStore";
import projectsList from "../utils/projectsList";
import ImagePlaceholder from "../assets/images/image-placeholder.webp";

const text = {
    en: {
        title: "Projects",
        intro: "I've built various projects, each designed to address specific challenges. Pick a cartridge to see it running.",
        code: "Source code",
        live: "See live",
        preview: (name) => `Preview ${name}`,
        video: "Video",
        newTab: "(opens in a new tab)",
    },
    es: {
        title: "Proyectos",
        intro: "He construido diversos proyectos, cada uno diseñado para resolver desafíos específicos. Elige un cartucho para verlo en acción.",
        code: "Código",
        live: "Ver en vivo",
        preview: (name) => `Vista previa de ${name}`,
        video: "Vídeo",
        newTab: "(se abre en otra pestaña)",
    },
};

// Cloudinary can render a still frame of a video: much lighter than loading every video.
const posterFor = (videoSrc) =>
    videoSrc
        .replace("/upload/", "/upload/so_2,w_640,f_auto,q_auto/")
        .replace(/\.\w+$/, ".jpg");

const Preview = ({ project }) => {
    const isOpen = useModalStore((s) => s.id === project.title);
    if (!isOpen) return null; // nothing loads (or plays) until the window is open
    return project.videoSrc ? (
        <video
            className="w-full bg-px-ink"
            src={project.videoSrc}
            poster={posterFor(project.videoSrc)}
            controls
            autoPlay
            muted
            playsInline
            controlsList="nodownload"
            disablePictureInPicture
        />
    ) : (
        <img className="w-full" src={project.imageSrc} alt={project.title} />
    );
};

const Cartridge = ({ project, index, headingLevel, t }) => {
    const openModal = useModalStore((s) => s.openModal);
    const Heading = `h${headingLevel}`;
    const thumb = project.videoSrc
        ? posterFor(project.videoSrc)
        : project.imageSrc || ImagePlaceholder;
    const hasPreview = Boolean(project.videoSrc || project.imageSrc);

    return (
        <li className="flex">
            <article className="cartridge pixel-frame flex flex-col w-full">
                {/* Cartridge label strip */}
                <div className="flex items-center justify-between px-3 py-1.5 bg-px-bark text-px-cream font-pixel text-xs">
                    <span>No. {String(index + 1).padStart(2, "0")}</span>
                    <span className="cartridge__grooves" aria-hidden="true" />
                </div>

                <button
                    type="button"
                    className="group relative block w-full aspect-video overflow-hidden bg-px-ink disabled:cursor-default"
                    onClick={() => openModal(project.title)}
                    disabled={!hasPreview}
                    aria-haspopup="dialog"
                    aria-label={
                        project.videoSrc
                            ? `${t.video}: ${t.preview(project.title)}`
                            : t.preview(project.title)
                    }
                >
                    <img
                        className="w-full h-full object-cover object-top transition-transform duration-150 ease-[steps(2,end)] group-hover:scale-105"
                        src={thumb}
                        alt=""
                        loading="lazy"
                        draggable="false"
                    />
                    {project.videoSrc && (
                        <span
                            className="absolute inset-0 grid place-items-center bg-px-ink/30"
                            aria-hidden="true"
                        >
                            <span className="pixel-btn !min-h-0 !px-3 !py-1 text-sm">
                                ▶ {t.video}
                            </span>
                        </span>
                    )}
                </button>

                <div className="flex flex-col flex-1 gap-3 p-4">
                    <Heading className="font-pixel text-lg sm:text-xl leading-tight">
                        {project.title}
                    </Heading>
                    <div className="mt-auto grid grid-cols-2 gap-2">
                        <a
                            className="pixel-btn pixel-btn--ghost !px-2 text-sm"
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FiGithub aria-hidden="true" /> {t.code}
                            <span className="sr-only">
                                {project.title} {t.newTab}
                            </span>
                        </a>
                        <a
                            className="pixel-btn !px-2 text-sm"
                            href={project.page}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FiExternalLink aria-hidden="true" /> {t.live}
                            <span className="sr-only">
                                {project.title} {t.newTab}
                            </span>
                        </a>
                    </div>
                </div>
            </article>
            {hasPreview && (
                <Modal id={project.title} title={project.title}>
                    <Preview project={project} />
                </Modal>
            )}
        </li>
    );
};

const Projects = () => {
    const lang = useLanguageStore((s) => s.lang);
    const t = text[lang];
    const { level } = useContext(SectionHeadingContext);

    return (
        <InfoSection
            title={
                <>
                    {t.title}{" "}
                    <PixelIcon name="scroll" className="inline-block w-7 h-7 -mt-1" />
                </>
            }
            maxWidth="max-w-6xl"
            customId="projects"
        >
            <PixelIcon
                name="flower"
                className="absolute top-3 right-4 w-10 h-10 sm:w-12 sm:h-12"
            />
            <p className="relative max-w-2xl mb-6">{t.intro}</p>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {projectsList.map((project, i) => (
                    <Cartridge
                        key={project.title}
                        project={project}
                        index={i}
                        headingLevel={(level || 1) + 1}
                        t={t}
                    />
                ))}
            </ul>
        </InfoSection>
    );
};

export default Projects;
