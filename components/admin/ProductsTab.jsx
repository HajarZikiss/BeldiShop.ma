import React, { useState } from 'react';
import { Eye, Trash2, Edit3, Plus, Search, Star, X, CheckCircle2 } from 'lucide-react';
import { Modal, ConfirmModal, SuccessToast } from './Modal.jsx';

const emptyProduct = { name: '', category: 'Cuisine', price: '', stockCount: '', description: '', image: '' };
const CATEGORIES = ['Cuisine', 'Mode', 'Décoration', 'Artisanat'];

export const ProductsTab = ({ products, addProduct, updateProduct, deleteProduct }) => {
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [toast, setToast] = useState('');

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const handleAdd = () => { setForm(emptyProduct); setShowAdd(true); };
  const handleEdit = (p) => { setForm({ name: p.name, category: p.category, price: p.price, stockCount: p.stockCount, description: p.description || '', image: p.image || '' }); setEditItem(p); };

  const handleSubmitAdd = (e) => {
    e.preventDefault();
    addProduct({ ...form, price: Number(form.price), stockCount: Number(form.stockCount) });
    setShowAdd(false);
    showToast('Produit ajouté');
  };

  const handleSubmitEdit = (e) => {
    e.preventDefault();
    updateProduct(editItem.id, { ...form, price: Number(form.price), stockCount: Number(form.stockCount) });
    setEditItem(null);
    showToast('Produit modifié');
  };

  const handleDelete = () => {
    deleteProduct(deleteId);
    setDeleteId(null);
    showToast('Produit supprimé');
  };

  const formFields = (
    <div className="space-y-4">
      <div className="space-y-1">
        <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Nom</label>
        <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Catégorie</label>
        <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full p-3 bg-royal/5 rounded-xl outline-none font-medium">
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Prix (DH)</label>
          <input required type="number" min="1" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Stock</label>
          <input required type="number" min="0" value={form.stockCount} onChange={e => setForm({...form, stockCount: e.target.value})} className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Description</label>
        <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows="3" className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium resize-none" />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">URL Image</label>
        <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" placeholder="/images/mon-produit.jpg" />
      </div>
      <button type="submit" className="w-full bg-royal text-white py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-terracotta transition-all mt-2">
        {editItem ? 'Sauvegarder' : 'Ajouter le Produit'}
      </button>
    </div>
  );

  return (
    <div className="space-y-8 fade-in">
      {toast && <SuccessToast message={toast} />}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-royal/20" size={18} />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un produit..." className="w-full pl-12 pr-4 py-3 bg-white border border-royal/5 rounded-2xl focus:ring-2 focus:ring-terracotta/20 outline-none font-medium text-sm" />
        </div>
        <button onClick={handleAdd} className="bg-royal text-white px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-terracotta transition-all hover:scale-105 shrink-0">
          <Plus size={16} />Ajouter
        </button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-royal/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-royal/10 text-[10px] font-black text-royal/40 uppercase tracking-widest">
                <th className="py-5 px-6">Produit</th><th className="py-5 px-4">Catégorie</th><th className="py-5 px-4">Prix</th><th className="py-5 px-4">Stock</th><th className="py-5 px-4">Note</th><th className="py-5 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-royal/5 text-sm font-medium text-royal">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-royal/[0.02] transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-royal/5 overflow-hidden shrink-0">
                        <img src={product.image} alt="" className="w-full h-full object-cover" onError={e => { e.target.style.display='none'; }} />
                      </div>
                      <span className="font-bold">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4"><span className="bg-royal/5 px-3 py-1 rounded-full text-xs font-bold">{product.category}</span></td>
                  <td className="py-4 px-4 font-bold text-terracotta">{product.price} DH</td>
                  <td className="py-4 px-4"><span className={`font-bold ${product.stockCount <= 5 ? 'text-red-500' : 'text-green-600'}`}>{product.stockCount}</span></td>
                  <td className="py-4 px-4"><div className="flex items-center gap-1"><Star size={14} className="text-saffron fill-saffron" /><span>{product.rating}</span></div></td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setViewItem(product)} className="p-2 rounded-xl hover:bg-royal/5 text-royal/40 hover:text-royal transition-colors"><Eye size={16} /></button>
                      <button onClick={() => handleEdit(product)} className="p-2 rounded-xl hover:bg-royal/5 text-royal/40 hover:text-terracotta transition-colors"><Edit3 size={16} /></button>
                      <button onClick={() => setDeleteId(product.id)} className="p-2 rounded-xl hover:bg-red-50 text-royal/40 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan="6" className="py-12 text-center text-royal/30 font-medium">Aucun produit trouvé</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && <Modal title="Nouveau Produit" onClose={() => setShowAdd(false)}><form onSubmit={handleSubmitAdd}>{formFields}</form></Modal>}
      {editItem && <Modal title="Modifier le Produit" onClose={() => setEditItem(null)}><form onSubmit={handleSubmitEdit}>{formFields}</form></Modal>}
      {viewItem && (
        <Modal title={viewItem.name} onClose={() => setViewItem(null)}>
          <div className="space-y-4">
            {viewItem.image && <img src={viewItem.image} alt="" className="w-full h-48 object-cover rounded-xl" onError={e => { e.target.style.display='none'; }} />}
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">Catégorie</p><p className="font-medium mt-1">{viewItem.category}</p></div>
              <div><p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">Prix</p><p className="font-bold text-terracotta mt-1">{viewItem.price} DH</p></div>
              <div><p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">Stock</p><p className="font-medium mt-1">{viewItem.stockCount}</p></div>
              <div><p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">Note</p><p className="font-medium mt-1">{viewItem.rating} ★</p></div>
            </div>
            {viewItem.description && <div><p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">Description</p><p className="text-sm text-royal/60 mt-1">{viewItem.description}</p></div>}
          </div>
        </Modal>
      )}
      {deleteId && <ConfirmModal message="Supprimer ce produit définitivement ?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />}
    </div>
  );
};
