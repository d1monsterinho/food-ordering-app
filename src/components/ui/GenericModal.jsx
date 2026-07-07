import {useEffect, useRef} from "react";
import {createPortal} from "react-dom";

export default function GenericModal({ className, children, open, onClose }) {
    const dialogRef = useRef();

    let styles = 'modal';
    styles += className ? ' ' + className : '';
    const modalPortal = document.getElementById('modal');

    useEffect(() => {
        const dialog = dialogRef.current;

        if (open) {
            dialog.showModal();
        }

        return () => dialog.close();
    }, [open]);

    return createPortal(
        <dialog className={styles} ref={dialogRef} onClose={onClose}>
            {children}
        </dialog>
    , modalPortal);
}