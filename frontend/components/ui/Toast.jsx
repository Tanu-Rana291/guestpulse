"use client";

import { createContext, useCallback, useContext, useState } from "react";

const ToastContext = createContext({ showToast: () => {} });

/**
 * Toast
 * Wrap your app (or a page) in <ToastProvider> and call useToast().showToast(message, variant)
 * variant: "success" | "error" | "info"
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, variant = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const colors = {
    success: "bg-positive",
    error: "bg-negative",
    info: "bg-forest",
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`${colors[t.variant]} text-sand text-sm rounded-lg px-4 py-2.5 shadow-lg animate-[fadeIn_0.2s_ease-out]`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
