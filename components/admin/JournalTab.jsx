import React, { useState } from 'react';
import { Edit3, Trash2, Plus } from 'lucide-react';
import { Modal, ConfirmModal, SuccessToast } from './Modal.jsx';

const emptyPost = { title: '', excerpt: '', content: '', author: '', date: '', image: '' };

export const JournalTab = ({ posts, addPost, updatePost, deletePost }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(emptyPost);
  const [toast, setToast] = useState('');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500); };

  const handleAdd = () => {
    setForm({ ...emptyPost, date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }) });
    setShowAdd(true);
  };

  const handleEdit = (p) => {
    setForm({ title: p.title, excerpt: p.excerpt, content: p.content || '', author: p.author, date: p.date, image: p.image || '' });
    setEditItem(p);
  };

  const handleSubmitAdd = (e) => {
    e.preventDefault();
    addPost(form);
    setShowAdd(false);
    showToast('Article ajouté');
  };

  const handleSubmitEdit = (e) => {
    e.preventDefault();
    updatePost(editItem.id, form);
    setEditItem(null);
    showToast('Article modifié');
  };

  const handleDelete = () => {
    deletePost(deleteId);
    setDeleteId(null);
    showToast('Article supprimé');
  };

  const formFields = (
    <div className="space-y-4">
      <div className="space-y-1">
        <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Titre</label>
        <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Auteur</label>
        <input required value={form.author} onChange={e => setForm({...form, author: e.target.value})} className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Extrait</label>
        <textarea required value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})} rows="2" className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium resize-none" />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">Contenu</label>
        <textarea required value={form.content} onChange={e => setForm({...form, content: e.target.value})} rows="5" className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium resize-none" />
      </div>
      <div className="space-y-1">
        <label className="text-[10px] font-black text-royal/40 uppercase tracking-widest block">URL Image</label>
        <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} className="w-full p-3 bg-royal/5 rounded-xl outline-none focus:ring-2 focus:ring-terracotta/20 font-medium" placeholder="/images/article.jpg" />
      </div>
      <button type="submit" className="w-full bg-royal text-white py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-terracotta transition-all mt-2">
        {editItem ? 'Sauvegarder' : 'Publier'}
      </button>
    </div>
  );

  return (
    <div className="space-y-8 fade-in">
      {toast && <SuccessToast message={toast} />}
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-serif text-royal font-bold italic">Articles du Journal ({posts.length})</h3>
        <button onClick={handleAdd} className="bg-royal text-white px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-terracotta transition-all hover:scale-105">
          <Plus size={16} />Nouvel Article
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-[2rem] shadow-sm border border-royal/5 overflow-hidden group hover:shadow-xl transition-all">
            <div className="aspect-video bg-royal/5 overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onError={e => { e.target.style.display='none'; }} />
            </div>
            <div className="p-6 space-y-3">
              <p className="text-[10px] font-black text-royal/30 uppercase tracking-widest">{post.date} — {post.author}</p>
              <h4 className="text-lg font-serif text-royal font-bold italic">{post.title}</h4>
              <p className="text-sm text-royal/50 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center gap-2 pt-2">
                <button onClick={() => handleEdit(post)} className="p-2 rounded-xl hover:bg-royal/5 text-royal/40 hover:text-terracotta transition-colors"><Edit3 size={16} /></button>
                <button onClick={() => setDeleteId(post.id)} className="p-2 rounded-xl hover:bg-red-50 text-royal/40 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
        {posts.length === 0 && <p className="col-span-full text-center text-royal/30 py-12 font-medium">Aucun article</p>}
      </div>
      {showAdd && <Modal title="Nouvel Article" onClose={() => setShowAdd(false)}><form onSubmit={handleSubmitAdd}>{formFields}</form></Modal>}
      {editItem && <Modal title="Modifier l'Article" onClose={() => setEditItem(null)}><form onSubmit={handleSubmitEdit}>{formFields}</form></Modal>}
      {deleteId && <ConfirmModal message="Supprimer cet article ?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />}
    </div>
  );
};
