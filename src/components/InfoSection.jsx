import React, { createContext, useContext } from "react";
import clsx from "clsx";

/*
 * Sections render an <h1> when they are the current view and an <h2> inside
 * the "read all" page. The route shell provides the level and a ref so focus
 * can move to the heading after navigation.
 */
export const SectionHeadingContext = createContext({ level: 2, ref: null });

/** True inside the "read all" page: sections should show everything, no interaction needed. */
export const useIsFullView = () => useContext(SectionHeadingContext).level !== 1;

const InfoSection = ({
    title = "",
    maxWidth = "max-w-5xl",
    noBackground = false,
    customId = "",
    className = "",
    children,
    ...props
}) => {
    const { level, ref } = useContext(SectionHeadingContext);
    const Heading = level === 1 ? "h1" : "h2";
    const headingId = customId ? `${customId}-title` : undefined;

    return (
        <section
            id={customId || undefined}
            aria-labelledby={headingId}
            className={clsx("relative w-full px-4 py-6 sm:px-6 sm:py-8", className)}
            {...props}
        >
            <div
                className={clsx(
                    "relative mx-auto",
                    maxWidth,
                    noBackground
                        ? ""
                        : "pixel-frame px-4 py-5 sm:px-7 sm:py-7 overflow-hidden",
                )}
            >
                <Heading
                    id={headingId}
                    ref={ref}
                    tabIndex={-1}
                    className="relative z-30 inline-block mb-5 px-3 py-1 font-pixel text-2xl sm:text-3xl font-bold text-px-paper bg-px-bark shadow-[var(--px)_var(--px)_0_0_var(--px-ink)]"
                >
                    {title}
                </Heading>
                {children}
            </div>
        </section>
    );
};

export default InfoSection;
