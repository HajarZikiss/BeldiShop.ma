import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Image as ImageIcon, Upload, Package, CheckCircle2, Factory, Settings } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export const ArtisanDashboard = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { isRTL } = useLanguage();
  const navigate = useNavigate();

  const [productForm, setProductForm] = useState({ name: '', description: '', stock: '' });
  const [success, setSuccess] = useState(false);

  React.useEffect(() => {
    if (!isAuthenticated || user?.role !== 'artisan') {
      navigate('/auth');
    }
  }, [isAuthenticated, user, navigate]);

  if (!user) return null;

  // Dummy orders data
  const upcomingOrders = [
    { id: '#CMD-1024', item: 'Tajine en Céramique de Safi', client: 'Karim B.', qty: 2, status: 'En attente', price: '900 MAD' },
    { id: '#CMD-1025', item: 'Lanterne en Cuivre', client: 'Sofia M.', qty: 1, status: 'Préparation', price: '850 MAD' }
  ];

  const handleProductSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setProductForm({ name: '', description: '', stock: '' });
    }, 3000);
  };

  const handleInputChange = (e) => {
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 fade-in">
      <div className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
        <p className="text-royal/40 font-black uppercase tracking-widest text-xs mt-4">Workspace Artisan Beldi</p>
        <h1 className="text-5xl font-serif text-royal font-bold italic mt-2">Bienvenue, {user.name}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Profile Card */}
        <div className="lg:col-span-1 bg-white p-10 rounded-[3rem] shadow-2xl border border-royal/5 space-y-8 zellige-pattern">
          <div className="relative w-32 h-32 mx-auto">
            <div className="w-full h-full bg-saffron rounded-full flex items-center justify-center text-royal font-black text-4xl shadow-xl">
               {user.avatar || user.name?.[0].toUpperCase()}
            </div>
            <div className="absolute bottom-0 right-0 bg-white p-1.5 rounded-full shadow border border-royal/5">
               <ShieldCheck size={24} className="text-terracotta" />
            </div>
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-serif font-bold text-royal italic">{user.name}</h2>
            <p className="text-royal/60 text-sm font-medium">{user.specialty || 'Artisan Maître'}</p>
          </div>
          <div className="pt-6 border-t border-royal/5 space-y-4">
            <div className={`flex items-center gap-4 text-royal/60 justify-center ${isRTL ? 'flex-row-reverse' : ''}`}>
               <Factory size={20} className="text-royal/40" />
               <span className="text-xs font-bold">{user.address || 'Médina'}</span>
            </div>
            
            <button 
              onClick={() => navigate('/profil')}
              className="w-full mt-6 py-4 flex items-center justify-center gap-2 rounded-2xl border-2 border-royal/5 text-[10px] font-black text-royal uppercase tracking-widest hover:border-terracotta hover:text-terracotta transition-all group"
            >
              <Settings size={16} className="group-hover:rotate-90 transition-transform duration-500" />
              <span>Modifier le profil</span>
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* Add Product Form */}
          <section className="bg-white p-10 rounded-[3rem] shadow-xl border border-royal/5 space-y-8">
            <h3 className={`text-2xl font-serif italic text-royal font-bold ${isRTL ? 'text-right' : 'text-left'}`}>Ajouter une Création</h3>
            
            {success && (
              <div className={`p-4 bg-green-50 border-l-4 border-green-500 rounded-r-xl flex items-center gap-3 text-green-700 text-sm font-medium ${isRTL ? 'flex-row-reverse text-right border-l-0 border-r-4 rounded-r-none rounded-l-xl' : ''}`}>
                <CheckCircle2 size={18} className="shrink-0" />
                <span>Création ajoutée avec succès !</span>
              </div>
            )}

            <form onSubmit={handleProductSubmit} className="space-y-8">
              {/* Image Upload Area */}
              <div className="w-full border-2 border-dashed border-royal/20 rounded-[2rem] p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-royal/5 transition-all group">
                 <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                   <ImageIcon size={24} className="text-royal/30" />
                 </div>
                 <p className="text-sm font-bold text-royal uppercase tracking-widest">Importer une image</p>
                 <p className="text-xs text-royal/40 mt-2">JPG, PNG, WEBP (Max 5MB)</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className={`text-[10px] font-black text-royal/40 uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Nom du produit</label>
                  <input name="name" required value={productForm.name} onChange={handleInputChange} className={`w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 font-medium ${isRTL ? 'text-right' : ''}`} placeholder="Ex: Tachette en Cuir" />
                </div>
                
                <div className="space-y-2">
                  <label className={`text-[10px] font-black text-royal/40 uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Description</label>
                  <textarea name="description" required value={productForm.description} onChange={handleInputChange} rows="4" className={`w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 font-medium resize-none ${isRTL ? 'text-right' : ''}`} placeholder="Décrivez l'histoire de cette création..."></textarea>
                </div>

                <div className="space-y-2">
                  <label className={`text-[10px] font-black text-royal/40 uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Quantité en stock</label>
                  <input name="stock" type="number" required min="1" value={productForm.stock} onChange={handleInputChange} className={`w-1/2 p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 font-medium ${isRTL ? 'text-right' : ''}`} placeholder="Ex: 5" />
                </div>
              </div>

              <div className={`flex ${isRTL ? 'justify-start' : 'justify-end'}`}>
                <button type="submit" className="bg-royal text-white px-8 py-4 rounded-full font-black text-[11px] uppercase tracking-widest flex items-center gap-2 hover:bg-terracotta transition-all shadow-xl hover:scale-105">
                  <Upload size={16} />
                  Publier
                </button>
              </div>
            </form>
          </section>

          {/* Incoming Orders Section */}
          <section className="bg-white p-10 rounded-[3rem] shadow-xl border border-royal/5 space-y-8">
             <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <h3 className="text-2xl font-serif italic text-royal font-bold">Commandes (<span className="text-terracotta">2</span>)</h3>
             </div>
             
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead>
                   <tr className="border-b border-royal/10 text-[10px] font-black text-royal/40 uppercase tracking-widest">
                     <th className="pb-4 pl-4">ID</th>
                     <th className="pb-4">Article</th>
                     <th className="pb-4">Qté</th>
                     <th className="pb-4">Client</th>
                     <th className="pb-4">Revenu</th>
                     <th className="pb-4">Statut</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-royal/5 text-sm font-medium text-royal">
                   {upcomingOrders.map((order, i) => (
                     <tr key={i} className="hover:bg-royal/5 transition-colors">
                       <td className="py-4 pl-4 font-bold">{order.id}</td>
                       <td className="py-4">{order.item}</td>
                       <td className="py-4">{order.qty}</td>
                       <td className="py-4 text-royal/60">{order.client}</td>
                       <td className="py-4 font-bold text-terracotta">{order.price}</td>
                       <td className="py-4">
                         <span className="bg-saffron/20 text-saffron px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                           {order.status}
                         </span>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </section>

        </div>
      </div>
    </div>
  );
};
