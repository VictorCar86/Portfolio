import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import LeafFall from "../components/LeafFall";
import profileImg from "../assets/images/profile.webp";
import { GetByLanguage } from "../utils/languageTools";

const socials = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/victorcar86/",
        Icon: FaLinkedin,
    },
    { name: "GitHub", href: "https://github.com/VictorCar86", Icon: FaGithub },
];

/** Hero of the village map: who I am, in one glance. */
const Home = ({ headingRef }) => {
    return (
        <section
            className="flex flex-col-reverse md:flex-row items-center justify-center gap-6 md:gap-10 animate-pixel-pop"
            aria-labelledby="hero-title"
        >
            <div className="pixel-frame w-full md:w-auto max-w-xl px-5 py-5 sm:px-7 sm:py-6 text-center md:text-left">
                <p className="font-pixel text-sm sm:text-base text-px-wood mb-1">
                    <GetByLanguage lang="en">Hi, traveler! I'm</GetByLanguage>
                    <GetByLanguage lang="es">¡Hola, viajero! Soy</GetByLanguage>
                </p>
                <h1
                    id="hero-title"
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-pixel font-bold text-[clamp(1.9rem,6vw,3.25rem)] leading-[1.05] text-px-ink text-pixel-shadow"
                >
                    Victor Manuel Carreño Peña
                </h1>
                <p className="mt-3 font-pixel text-xl sm:text-2xl text-px-moss">
                    <GetByLanguage lang="en">Web Developer</GetByLanguage>
                    <GetByLanguage lang="es">Desarrollador Web</GetByLanguage>
                    <span className="inline-block ml-1 animate-blink" aria-hidden="true">
                        _
                    </span>
                </p>
                <ul className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
                    {socials.map(({ name, href, Icon }) => (
                        <li key={name}>
                            <a
                                className="pixel-btn text-base"
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Icon className="w-5 h-5" aria-hidden="true" />
                                <span>{name}</span>
                                <span className="sr-only">
                                    <GetByLanguage lang="en">
                                        (opens in a new tab)
                                    </GetByLanguage>
                                    <GetByLanguage lang="es">
                                        (se abre en otra pestaña)
                                    </GetByLanguage>
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="relative shrink-0 w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72">
                <div aria-hidden="true">
                    <LeafFall className="absolute top-0 left-0 rotate-45 w-full -z-10 scale-[1.35] -translate-y-4 select-none" />
                </div>
                <img
                    className="relative w-[88%] h-[88%] m-[6%] object-cover rounded-full border-[length:var(--px)] border-px-ink shadow-[6px_6px_0_0_rgb(43_29_20/0.45)] select-none"
                    draggable="false"
                    src={profileImg}
                    alt="Victor Carreño"
                    width="288"
                    height="288"
                />
            </div>
        </section>
    );
};

export default Home;
