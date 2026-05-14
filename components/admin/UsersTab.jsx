import React, { useState } from 'react';
import { Eye, Trash2 } from 'lucide-react';
import { Modal, ConfirmModal, SuccessToast } from './Modal.jsx';

export const UsersTab = ({ users, deleteUser }) => {
  const [viewUser, setViewUser] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState('');

  const handleDelete = () => {
    deleteUser(deleteId);
    setDeleteId(null);
    setToast('Utilisateur supprimé');
    setTimeout(() => setToast(''), 2500);
  };

  return (
    <div className="space-y-8 fade-in">
      {toast && <SuccessToast message={toast} />}
      <h3 className="text-2xl font-serif text-royal font-bold italic">Gestion des Utilisateurs ({users.length})</h3>
      <div className="bg-white rounded-[2rem] shadow-sm border border-royal/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-royal/10 text-[10px] font-black text-royal/40 uppercase tracking-widest">
                <th className="py-5 px-6">Utilisateur</th><th className="py-5 px-4">Email</th><th className="py-5 px-4">Rôle</th><th className="py-5 px-4">Commandes</th><th className="py-5 px-4">Inscrit le</th><th className="py-5 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-royal/5 text-sm font-medium text-royal">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-royal/[0.02] transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-saffron/20 flex items-center justify-center text-royal font-bold">{user.name[0]}</div>
                      <span className="font-bold">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-royal/60">{user.email}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${user.role === 'artisan' ? 'bg-terracotta/10 text-terracotta' : 'bg-royal/5 text-royal'}`}>{user.role}</span>
                  </td>
                  <td className="py-4 px-4">{user.orders}</td>
                  <td className="py-4 px-4 text-royal/40">{user.joined}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setViewUser(user)} className="p-2 rounded-xl hover:bg-royal/5 text-royal/40 hover:text-royal transition-colors"><Eye size={16} /></button>
                      <button onClick={() => setDeleteId(user.id)} className="p-2 rounded-xl hover:bg-red-50 text-royal/40 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {users.length === 0 && <tr><td colSpan="6" className="py-12 text-center text-royal/30 font-medium">Aucun utilisateur</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
      {viewUser && (
        <Modal title={viewUser.name} onClose={() => setViewUser(null)}>
          <div className="space-y-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-saffron/20 flex items-center justify-center text-royal font-bold text-3xl">{viewUser.name[0]}</div>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div><p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">Email</p><p className="font-medium mt-1">{viewUser.email}</p></div>
              <div><p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">Rôle</p><p className="font-medium mt-1 capitalize">{viewUser.role}</p></div>
              <div><p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">Commandes</p><p className="font-medium mt-1">{viewUser.orders}</p></div>
              <div><p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">Inscrit le</p><p className="font-medium mt-1">{viewUser.joined}</p></div>
            </div>
          </div>
        </Modal>
      )}
      {deleteId && <ConfirmModal message="Supprimer cet utilisateur ?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />}
    </div>
  );
};
