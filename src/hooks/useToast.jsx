import { createContext, useContext, useCallback, useMemo, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const pushToast = useCallback((toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setToasts((current) => [...current, { id, ...toast }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((entry) => entry.id !== id));
    }, toast.duration ?? 3600);
  }, []);

  const api = useMemo(
    () => ({
      push: pushToast,
      success: (message, options = {}) =>
        pushToast({
          title: options.title || 'Success',
          message,
          duration: options.duration
        }),
      error: (message, options = {}) =>
        pushToast({
          title: options.title || 'Unable to send',
          message,
          duration: options.duration
        })
    }),
    [pushToast]
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="fixed right-4 top-4 z-[70] flex w-[min(92vw,360px)] flex-col gap-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="glass-card rounded-2xl border-white/15 px-4 py-3 text-sm text-slate-100 shadow-glass"
          >
            <p className="font-semibold text-white">{toast.title}</p>
            <p className="mt-1 text-slate-300">{toast.message}</p>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
}
