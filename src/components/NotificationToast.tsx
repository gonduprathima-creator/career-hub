import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'error' | 'info';
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </AnimatePresence>
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onClose: () => void }> = ({ toast, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -10 }}
      layout
      className={`p-4 rounded-xl shadow-lg border backdrop-blur-md flex items-start gap-3 text-white ${
        toast.type === 'success'
          ? 'bg-emerald-950/80 border-emerald-500/30'
          : toast.type === 'error'
          ? 'bg-rose-950/80 border-rose-500/30'
          : 'bg-zinc-900/90 border-zinc-700/50'
      }`}
    >
      <div className="mt-0.5">
        {toast.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-400" />}
        {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400" />}
        {toast.type === 'info' && <Info className="w-5 h-5 text-sky-400" />}
      </div>
      <div className="flex-1 text-sm font-medium pr-2">
        {toast.text}
      </div>
      <button
        onClick={onClose}
        className="text-zinc-400 hover:text-white transition-colors cursor-pointer mt-0.5"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};
