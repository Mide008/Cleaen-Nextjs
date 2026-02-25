'use client';
import React, { createContext, useContext, useState, useCallback } from 'react';

type ToastType = 'success' | 'error' | 'warning' | 'info';
interface Toast { id: number; title: string; msg?: string; type: ToastType; }

interface ToastContextValue { toast: (title: string, msg?: string, type?: ToastType) => void; }
const ToastContext = createContext<ToastContextValue>({ toast: () => {} });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  let counter = 0;

  const toast = useCallback((title: string, msg = '', type: ToastType = 'success') => {
    const id = ++counter;
    setToasts((prev) => [...prev, { id, title, msg, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 12, pointerEvents: 'none' }}>
        {toasts.map((t) => (
          <div key={t.id} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '14px 20px',
            background: 'var(--bg-elevated)',
            border: `1px solid ${t.type === 'error' ? 'rgba(239,68,68,0.35)' : t.type === 'warning' ? 'rgba(245,158,11,0.35)' : 'rgba(34,197,94,0.35)'}`,
            borderRadius: 'var(--r-lg)',
            boxShadow: 'var(--shadow-elevated)',
            minWidth: 280, maxWidth: 360,
            animation: 'toast-in 0.4s var(--ease-out) both',
          }}>
            <span style={{ fontSize: 20 }}>{icons[t.type]}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>{t.title}</div>
              {t.msg && <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{t.msg}</div>}
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
