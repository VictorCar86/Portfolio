import React from "react";
import InfoSection from "../components/InfoSection";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { GetByLanguage } from "../utils/languageTools";

const svgStyles = "w-7 h-7";
const contactPages = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/victorcar86/",
        svg: <FaLinkedin className={svgStyles} aria-hidden="true" />,
    },
    {
        name: "GitHub",
        href: "https://github.com/VictorCar86",
        svg: <FaGithub className={svgStyles} aria-hidden="true" />,
    },
];

const Contact = () => {
    return (
        <InfoSection
            title={
                <>
                    <GetByLanguage lang="en">
                        Contact <span aria-hidden="true">📡</span>
                    </GetByLanguage>
                    <GetByLanguage lang="es">
                        Contacto <span aria-hidden="true">📡</span>
                    </GetByLanguage>
                </>
            }
            maxWidth="max-w-xl"
            customId="contact"
        >
            <p className="mb-5">
                <GetByLanguage lang="en">
                    Have an idea, a role or just want to say hi? Leave a letter in my
                    mailbox:
                </GetByLanguage>
                <GetByLanguage lang="es">
                    ¿Tienes una idea, una vacante o solo quieres saludar? Deja una carta
                    en mi buzón:
                </GetByLanguage>
            </p>
            <ul className="flex flex-wrap gap-3">
                {contactPages.map((page) => (
                    <li key={page.name}>
                        <a
                            className="pixel-btn text-lg"
                            href={page.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {page.svg}
                            <span>{page.name}</span>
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
        </InfoSection>
    );
};

export default Contact;
