"use client";

import { useEffect, useRef } from "react";

/**
 * Modal
 * @param {boolean} isOpen
 * @param {() => void} onClose
 * @param {string} title
 * @param {React.ReactNode} children
 */
export default function Modal({ isOpen, onClose, title, children }) {
  const dialogRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Basic focus trap: focus the dialog when it opens
  useEffect(() => {
    if (isOpen && dialogRef.current) {
      dialogRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/50 dark:bg-black/60 px-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          // Simple trap: keep Tab focus inside the dialog
          if (e.key === "Tab") {
            const focusables = dialogRef.current.querySelectorAll(
              'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }}
        className="w-full max-w-md rounded-xl bg-sand dark:bg-sand-dark border border-forest/10 dark:border-sand/10 p-6 outline-none"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-700 text-forest dark:text-sage">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-charcoal/60 dark:text-sand/60 hover:text-clay"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
