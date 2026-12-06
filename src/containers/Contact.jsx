import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import InfoSection from "../components/InfoSection";
import PixelIcon from "../components/PixelIcon";
import useLanguageStore from "../store/languageStore";

const text = {
    en: {
        title: "Contact",
        greeting: "Dear traveler,",
        body: "Have an idea, a role or just want to say hi? Leave a letter in my mailbox and I'll write back as soon as I can.",
        signature: "— Victor",
        newTab: "(opens in a new tab)",
    },
    es: {
        title: "Contacto",
        greeting: "Querido viajero:",
        body: "¿Tienes una idea, una vacante o solo quieres saludar? Deja una carta en mi buzón y te responderé en cuanto pueda.",
        signature: "— Victor",
        newTab: "(se abre en otra pestaña)",
    },
};

const contactPages = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/victorcar86/",
        Icon: FaLinkedin,
    },
    { name: "GitHub", href: "https://github.com/VictorCar86", Icon: FaGithub },
];

const Contact = () => {
    const lang = useLanguageStore((s) => s.lang);
    const t = text[lang];

    return (
        <InfoSection
            title={
                <>
                    {t.title}{" "}
                    <PixelIcon name="letter" className="inline-block w-7 h-7 -mt-1" />
                </>
            }
            maxWidth="max-w-3xl"
            customId="contact"
        >
            <div className="grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] items-center">
                <div className="mailbox mx-auto" aria-hidden="true">
                    <PixelIcon name="mailbox" className="w-28 h-28 sm:w-36 sm:h-36" />
                    <PixelIcon name="letter" className="mailbox__letter w-10 h-10" />
                </div>

                {/* A lined paper letter */}
                <div className="letter-paper p-5 sm:p-6 border-[length:var(--px)] border-px-ink">
                    <p className="font-pixel text-xl mb-2">{t.greeting}</p>
                    <p className="leading-[2rem] mb-3">{t.body}</p>
                    <p className="font-pixel text-right text-px-wood mb-4">
                        {t.signature}
                    </p>
                    <ul className="flex flex-wrap gap-3">
                        {contactPages.map(({ name, href, Icon }) => (
                            <li key={name}>
                                <a
                                    className="pixel-btn text-lg"
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Icon className="w-6 h-6" aria-hidden="true" />
                                    <span>{name}</span>
                                    <span className="sr-only">{t.newTab}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </InfoSection>
    );
};

export default Contact;
