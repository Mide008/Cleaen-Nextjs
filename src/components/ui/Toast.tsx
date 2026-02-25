'use client';
import { useEffect, useState } from 'react';
import { useAppStore } from '@/store';
import type { Toast } from '@/types';

const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };

function ToastItem({ toast }: { toast: Toast }) {
  const removeToast = useAppStore((s) => s.removeToast);
  const [out, setOut] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => { setOut(true); setTimeout(() => removeToast(toast.id), 400); }, 3100);
    return () => clearTimeout(t);
  }, [toast.id, removeToast]);

  return (
    <div className={`toast toast-${toast.type} ${out ? 'out' : ''}`} onClick={() => removeToast(toast.id)}>
      <span style={{ fontSize: 20 }}>{icons[toast.type]}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{toast.title}</div>
        {toast.message && <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{toast.message}</div>}
      </div>
    </div>
  );
}

export default function ToastContainer() {
  const toasts = useAppStore((s) => s.toasts);
  return (
    <div className="toast-container">
      {toasts.map((t) => <ToastItem key={t.id} toast={t} />)}
    </div>
  );
}
