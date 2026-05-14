import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';

const ADMIN_EMAIL = 'hajarzikiss2006@gmail.com';
const ADMIN_PASSWORD = 'hqjqrkoko489';

export const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      if (formData.email.trim() === ADMIN_EMAIL && formData.password.trim() === ADMIN_PASSWORD) {
        localStorage.setItem('beldi_admin_auth', JSON.stringify({
          authenticated: true,
          email: ADMIN_EMAIL,
          loginTime: Date.now()
        }));
        navigate('/admin/dashboard');
      } else {
        setError('Identifiants incorrects. Accès refusé.');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white z-10">
        <div className="max-w-md w-full space-y-10">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto bg-royal/5 rounded-3xl flex items-center justify-center mb-6">
              <ShieldCheck size={36} className="text-royal" />
            </div>
            <h1 className="text-5xl font-serif text-royal font-bold italic leading-tight">
              Espace Admin
            </h1>
            <p className="text-royal/40 font-black uppercase tracking-widest text-[10px]">
              Accès restreint — Panneau de contrôle
            </p>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-xl flex items-center gap-3 animate-shake text-red-700 text-sm font-medium">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-royal uppercase tracking-widest block">
                Adresse Email
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-royal/30 group-focus-within:text-terracotta transition-colors" size={18} />
                <input
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  type="email"
                  className="w-full pl-12 pr-4 py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium border border-transparent focus:border-terracotta/10 shadow-inner"
                  placeholder="admin@beldishop.ma"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-royal uppercase tracking-widest block">
                Mot de passe
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-royal/30 group-focus-within:text-terracotta transition-colors" size={18} />
                <input
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  type="password"
                  className="w-full pl-12 pr-4 py-4 bg-royal/5 rounded-2xl outline-none focus:ring-2 focus:ring-terracotta/20 transition-all font-medium border border-transparent focus:border-terracotta/10 shadow-inner"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-royal text-white py-5 rounded-full font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:shadow-2xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg disabled:opacity-50"
            >
              <span>{loading ? '...' : 'Connexion Admin'}</span>
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="text-center">
            <p className="text-royal/30 text-[10px] font-bold uppercase tracking-widest">
              BeldiShop.ma — Panneau d'Administration
            </p>
          </div>
        </div>
      </div>

      <div className="hidden lg:block w-1/2 relative bg-royal overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-royal-dark via-royal to-royal-muted"></div>
        <div className="absolute inset-0 zellige-pattern opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-royal-dark/80 via-transparent to-transparent"></div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-8 max-w-lg px-8">
            <div className="w-24 h-24 mx-auto border-2 border-saffron/30 rounded-full flex items-center justify-center">
              <ShieldCheck size={48} className="text-saffron" />
            </div>
            <h2 className="text-6xl font-serif italic font-bold text-white leading-tight">
              Contrôle <span className="text-saffron">Total</span>
            </h2>
            <p className="text-xl text-white/50 font-serif italic leading-relaxed">
              "Gérez votre empire artisanal depuis un seul tableau de bord."
            </p>
            <div className="flex justify-center gap-8 pt-4">
              {['Produits', 'Commandes', 'Utilisateurs'].map((item) => (
                <span key={item} className="text-[10px] text-saffron/60 font-black uppercase tracking-widest border border-saffron/20 px-4 py-2 rounded-full">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        .animate-shake { animation: shake 0.3s ease-in-out; }
      `}</style>
    </div>
  );
};
