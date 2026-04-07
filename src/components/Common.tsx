import React from 'react';

interface PillProps {
  children: React.ReactNode;
  variant?: 'gold' | 'green' | 'grey' | 'blue' | 'red';
}

export function Pill({ children, variant = 'gold' }: PillProps) {
  return <span className={`pill pill-${variant}`}>{children}</span>;
}

interface Toast {
  id: number;
  msg: string;
  type: 'success' | 'error' | 'info';
}

interface ToastContainerProps {
  toasts: Toast[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span className="toast-icon">{icons[t.type] || '✅'}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}
