import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SuccessToast } from './Modal.jsx';

const STATUS_STYLES = {
  'Livré': 'bg-green-50 text-green-700',
  'En cours': 'bg-saffron/20 text-saffron',
  'En attente': 'bg-blue-50 text-blue-700',
  'Annulé': 'bg-red-50 text-red-500',
};
const STATUSES = ['Livré', 'En cours', 'En attente', 'Annulé'];

export const OrdersTab = ({ orders, updateOrderStatus }) => {
  const [filter, setFilter] = useState('Tous');
  const [toast, setToast] = useState('');

  const filtered = filter === 'Tous' ? orders : orders.filter(o => o.status === filter);

  const handleStatusChange = (id, status) => {
    updateOrderStatus(id, status);
    setToast(`Statut changé → ${status}`);
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div className="space-y-8 fade-in">
      {toast && <SuccessToast message={toast} />}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h3 className="text-2xl font-serif text-royal font-bold italic">Toutes les Commandes ({filtered.length})</h3>
        <div className="relative group w-full sm:w-48">
          <select value={filter} onChange={e => setFilter(e.target.value)} className="w-full appearance-none bg-white border border-royal/5 rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-widest outline-none cursor-pointer pr-10">
            <option value="Tous">Tous</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-royal/40" size={16} />
        </div>
      </div>
      <div className="bg-white rounded-[2rem] shadow-sm border border-royal/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-royal/10 text-[10px] font-black text-royal/40 uppercase tracking-widest">
                <th className="py-5 px-6">ID</th><th className="py-5 px-4">Client</th><th className="py-5 px-4">Articles</th><th className="py-5 px-4">Total</th><th className="py-5 px-4">Date</th><th className="py-5 px-4">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-royal/5 text-sm font-medium text-royal">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-royal/[0.02] transition-colors">
                  <td className="py-4 px-6 font-bold">{order.id}</td>
                  <td className="py-4 px-4">{order.client}</td>
                  <td className="py-4 px-4 text-royal/60">{order.items}</td>
                  <td className="py-4 px-4 font-bold text-terracotta">{order.total} MAD</td>
                  <td className="py-4 px-4 text-royal/40">{order.date}</td>
                  <td className="py-4 px-4">
                    <select value={order.status} onChange={e => handleStatusChange(order.id, e.target.value)}
                      className={`appearance-none px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer outline-none ${STATUS_STYLES[order.status]}`}>
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="6" className="py-12 text-center text-royal/30 font-medium">Aucune commande</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
