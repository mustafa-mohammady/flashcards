import type { ReactNode } from "react";

type ModalProps = {
  children: ReactNode;
  onClose: () => void;
};

// A box in the middle of the screen with a dark background behind it.
// Clicking the dark background closes it.
export function Modal({ children, onClose }: ModalProps) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-10 flex items-center justify-center bg-slate-900/50 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()} // clicks inside do not close it
        className="w-full max-w-lg"
      >
        {children}
      </div>
    </div>
  );
}
