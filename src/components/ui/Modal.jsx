import { useId, useLayoutEffect, useRef } from "react";

// Uses the browser's own <dialog> element. showModal() gives us the dark
// backdrop, closing with Escape, and keyboard focus that stays inside.
export default function Modal({ open, title, onClose, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  // <dialog> is opened by calling a method, not by a prop. This effect keeps
  // it matching the `open` prop. The layout version runs before the browser
  // paints, so an empty dialog never flashes on screen.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-3xl bg-paper p-6 text-ink backdrop:bg-ink/45 sm:p-8"
    >
      {/* Contents exist only while open, so a form always starts fresh. */}
      {open && (
        <>
          <h2 id={titleId} className="mb-6 text-2xl font-medium tracking-tight">
            {title}
          </h2>
          {children}
        </>
      )}
    </dialog>
  );
}
