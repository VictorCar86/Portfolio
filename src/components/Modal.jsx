import React, { useEffect, useRef } from "react";
import useModalStore from "../store/modalStore";
import useLanguageStore from "../store/languageStore";
import "../styles/Modal.css";

/*
 * Pixel window built on <dialog>: native focus trap, Esc to close and
 * focus returned to the opener. Only one is open at a time (modalStore).
 */
const Modal = ({ id, title, onClose, children }) => {
    const dialogRef = useRef(null);
    const modalId = useModalStore((s) => s.id);
    const closeModal = useModalStore((s) => s.closeModal);
    const lang = useLanguageStore((s) => s.lang);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (id === modalId && !dialog.open) dialog.showModal();
        if (id !== modalId && dialog.open) dialog.close();
    }, [id, modalId]);

    // Native close (Esc, close button, backdrop) keeps the store in sync.
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const onDialogClose = () => {
            onClose?.();
            if (useModalStore.getState().id === id) closeModal();
        };
        dialog.addEventListener("close", onDialogClose);
        return () => dialog.removeEventListener("close", onDialogClose);
    }, [id, onClose, closeModal]);

    const handleBackdropClick = (e) => {
        if (e.target === dialogRef.current) dialogRef.current.close();
    };

    return (
        <dialog
            ref={dialogRef}
            onClick={handleBackdropClick}
            aria-labelledby={`${id}-modal-title`}
            className="pixel-modal p-0 bg-transparent overflow-visible max-w-[min(56rem,calc(100vw-2rem))] w-full"
        >
            <div className="pixel-frame animate-pixel-pop">
                <div className="flex items-center justify-between gap-3 px-4 py-2 bg-px-bark text-px-paper">
                    <h2 id={`${id}-modal-title`} className="font-pixel text-lg truncate">
                        {title}
                    </h2>
                    <button
                        type="button"
                        onClick={() => dialogRef.current?.close()}
                        className="pixel-btn !min-h-[36px] !px-2 text-sm"
                        aria-label={lang === "en" ? "Close" : "Cerrar"}
                    >
                        <span aria-hidden="true">✕</span>
                    </button>
                </div>
                <div className="p-3 sm:p-4 max-h-[calc(100dvh-8rem)] overflow-auto">
                    {children}
                </div>
            </div>
        </dialog>
    );
};

export default Modal;
