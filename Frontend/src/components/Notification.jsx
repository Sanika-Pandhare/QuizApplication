import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Notification({ notifications, onClose }) {
  if (!notifications || notifications.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {notifications.map((n) => (
        <div
          key={n.id}
          className={`pointer-events-auto flex items-center gap-3 p-4 rounded-2xl text-white shadow-2xl backdrop-blur-xl border animate-slideInRight transition-all ${
            n.type === 'success'
              ? 'bg-emerald-600/90 border-emerald-500 shadow-emerald-900/30'
              : n.type === 'error'
              ? 'bg-red-600/90 border-red-500 shadow-red-900/30'
              : 'bg-indigo-600/90 border-indigo-500 shadow-indigo-900/30'
          }`}
        >
          {n.type === 'success' && <CheckCircle2 className="w-5 h-5 flex-shrink-0" />}
          {n.type === 'error' && <AlertCircle className="w-5 h-5 flex-shrink-0" />}
          {(!n.type || n.type === 'info') && <Info className="w-5 h-5 flex-shrink-0" />}
          <span className="flex-1 text-sm font-medium">{n.message}</span>
          <button
            onClick={() => onClose(n.id)}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
