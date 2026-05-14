import React, { useState } from 'react';
import { SuccessToast } from './Modal.jsx';

export const SettingsTab = ({ settings, updateSettings }) => {
  const [form, setForm] = useState({ ...settings });
  const [toast, setToast] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(form);
    setToast('Paramètres sauvegardés');
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div className="space-y-8 fade-in max-w-2xl">
      {toast && <SuccessToast message={toast} />}
      <h3 className="text-2xl font-serif text-royal font-bold italic">Paramètres du Site</h3>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2rem] shadow-sm border border-royal/5 space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Nom du Site</label>
          <input value={form.siteName} onChange={e => setForm({...form, siteName: e.target.value})} className="w-full p-4 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Description</label>
          <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows="3" className="w-full p-4 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium resize-none" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Email de Contact</label>
          <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full p-4 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Devise</label>
            <input value={form.currency} onChange={e => setForm({...form, currency: e.target.value})} className="w-full p-4 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Téléphone</label>
            <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full p-4 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Adresse</label>
          <input value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="w-full p-4 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
        </div>
        <button type="submit" className="bg-royal text-white px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-terracotta transition-all hover:scale-105">
          Sauvegarder
        </button>
      </form>
    </div>
  );
};
