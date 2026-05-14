import React from 'react';
import { X } from 'lucide-react';

export const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
    <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
      <div className="flex items-center justify-between p-6 border-b border-royal/5">
        <h3 className="text-xl font-serif text-royal font-bold italic">{title}</h3>
        <button onClick={onClose} className="p-2 rounded-xl hover:bg-royal/5 text-royal/40 hover:text-royal transition-colors">
          <X size={20} />
        </button>
      </div>
      <div className="p-6">{children}</div>
    </div>
  </div>
);

export const ConfirmModal = ({ message, onConfirm, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onCancel}>
    <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm p-8 space-y-6 text-center" onClick={e => e.stopPropagation()}>
      <p className="text-royal font-medium">{message}</p>
      <div className="flex gap-3 justify-center">
        <button onClick={onCancel} className="px-6 py-3 rounded-full border border-royal/10 text-royal text-[10px] font-black uppercase tracking-widest hover:bg-royal/5 transition-all">Annuler</button>
        <button onClick={onConfirm} className="px-6 py-3 rounded-full bg-red-500 text-white text-[10px] font-black uppercase tracking-widest hover:bg-red-600 transition-all">Supprimer</button>
      </div>
    </div>
  </div>
);

export const SuccessToast = ({ message }) => (
  <div className="fixed top-6 right-6 z-50 bg-green-500 text-white px-6 py-4 rounded-2xl shadow-2xl font-bold text-sm flex items-center gap-2 fade-in">
    ✓ {message}
  </div>
);
