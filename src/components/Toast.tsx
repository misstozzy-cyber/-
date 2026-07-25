import React from 'react';
import { ToastMessage } from '../types';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const getIcon = () => {
            switch (toast.type) {
              case 'success':
                return <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />;
              case 'error':
                return <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />;
              case 'warning':
                return <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />;
              case 'info':
              default:
                return <Info className="w-5 h-5 text-sky-600 shrink-0" />;
            }
          };

          const getBgBorder = () => {
            switch (toast.type) {
              case 'success':
                return 'bg-emerald-50 border-emerald-200/80 text-emerald-950';
              case 'error':
                return 'bg-rose-50 border-rose-200/80 text-rose-950';
              case 'warning':
                return 'bg-amber-50 border-amber-200/80 text-amber-950';
              case 'info':
              default:
                return 'bg-sky-50 border-sky-200/80 text-sky-950';
            }
          };

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto p-4 rounded-xl border shadow-lg flex items-start gap-3 ${getBgBorder()}`}
            >
              {getIcon()}
              <div className="flex-1 text-sm">
                {toast.title && <div className="font-semibold mb-0.5">{toast.title}</div>}
                <div className="text-slate-700 leading-snug">{toast.message}</div>
              </div>
              <button
                onClick={() => onDismiss(toast.id)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition-colors shrink-0"
                aria-label="关闭提示"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
