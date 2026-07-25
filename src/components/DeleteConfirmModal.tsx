import React from 'react';
import { Customer } from '../types';
import { AlertTriangle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface DeleteConfirmModalProps {
  customer: Customer | null;
  onClose: () => void;
  onConfirm: (customer: Customer) => void;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  customer,
  onClose,
  onConfirm,
}) => {
  if (!customer) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-2xl transition-all border border-slate-200 z-10"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900 mb-1">确认删除该客户？</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  你即将从系统彻底删除客户{' '}
                  <span className="font-bold text-slate-900 bg-rose-50 px-1.5 py-0.5 rounded text-rose-700 border border-rose-200/60">
                    “{customer.name} ({customer.company})”
                  </span>{' '}
                  的相关记录。此操作不可撤销，请确认。
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => onConfirm(customer)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold transition-all shadow-sm"
              >
                确认删除
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
