import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { User, Mail, MapPin, ShieldCheck, Camera, CheckCircle2, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { login } from '../store/authSlice.js';

export const Profile = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { t, isRTL, language } = useLanguage();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
    } else if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || ''
      });
    }
  }, [isAuthenticated, user, navigate]);

  if (!user) return null;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setAvatarPreview(imageUrl);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate updating backend DB & Redux
    const updatedUser = { ...user, ...formData };
    dispatch(login(updatedUser)); // using login action to override user state

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 fade-in">
      <div className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
        <p className="text-royal/40 font-black uppercase tracking-widest text-xs mt-4">
          {user.role === 'artisan' ? 'Paramètres Artisan' : 'Paramètres du Profil'}
        </p>
        <h1 className="text-5xl font-serif text-royal font-bold italic mt-2">
           Configuration
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Profile Card Summary */}
        <div className="lg:col-span-1 bg-white p-10 rounded-[3rem] shadow-2xl border border-royal/5 space-y-8 zellige-pattern">
          <div className="relative w-32 h-32 mx-auto">
            {avatarPreview ? (
              <img src={avatarPreview} alt="Avatar" className="w-full h-full rounded-full object-cover shadow-xl border-4 border-white" />
            ) : (
              <div className="w-full h-full bg-saffron rounded-full flex items-center justify-center text-royal font-black text-4xl shadow-xl border-4 border-white">
                {user.avatar || (user.name && user.name.length > 0 ? user.name[0].toUpperCase() : 'U')}
              </div>
            )}
            
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageChange} 
              accept="image/*" 
              className="hidden" 
            />
            
            <button 
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="absolute bottom-0 right-0 bg-royal text-white p-2.5 rounded-full border-4 border-white hover:bg-terracotta transition-all shadow-lg hover:scale-110"
            >
              <Camera size={18} />
            </button>
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-serif font-bold text-royal italic">{formData.name || user.name}</h2>
            <p className="text-royal/60 text-sm">{user.role === 'artisan' ? user.specialty : t.auth.profile}</p>
          </div>
          <div className="pt-6 border-t border-royal/5 space-y-4">
            <div className={`flex items-center gap-4 text-royal/60 justify-center ${isRTL ? 'flex-row-reverse' : ''}`}>
               <ShieldCheck size={20} className="text-green-500" />
               <span className="text-xs font-bold uppercase tracking-widest">Compte Vérifié</span>
            </div>
          </div>
        </div>

        {/* Info Edit Form */}
        <div className="lg:col-span-2 space-y-8">
          
          {success && (
            <div className={`p-6 bg-green-50 border-l-4 border-green-500 rounded-r-2xl flex items-center gap-4 text-green-700 font-bold shadow-sm ${isRTL ? 'flex-row-reverse text-right border-l-0 border-r-4 rounded-r-none rounded-l-2xl' : ''}`}>
              <CheckCircle2 size={24} className="shrink-0" />
              <span>Vos modifications ont été enregistrées avec succès.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* Personal & Account Info */}
            <section className="bg-white p-10 rounded-[3rem] shadow-xl border border-royal/5 space-y-8">
              <h3 className={`text-2xl font-serif italic text-royal font-bold ${isRTL ? 'text-right' : 'text-left'}`}>Informations Personnelles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                <div className="space-y-3">
                  <label className={`text-[10px] font-black text-royal/40 uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Nom Complet</label>
                  <div className="relative group">
                    <User className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-royal/30 group-focus-within:text-terracotta transition-colors`} size={18} />
                    <input 
                      name="name"
                      required
                      value={formData.name} 
                      onChange={handleInputChange}
                      className={`w-full p-4 bg-royal/5 rounded-2xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 font-medium ${isRTL ? 'pr-12 text-right' : 'pl-12 text-left'}`} 
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className={`text-[10px] font-black text-royal/40 uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Numéro de Téléphone</label>
                  <div className="relative group">
                    <Phone className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-royal/30 group-focus-within:text-terracotta transition-colors`} size={18} />
                    <input 
                      name="phone"
                      value={formData.phone} 
                      onChange={handleInputChange}
                      placeholder="+212 600 000 000"
                      className={`w-full p-4 bg-royal/5 rounded-2xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 font-medium ${isRTL ? 'pr-12 text-right' : 'pl-12 text-left'}`} 
                    />
                  </div>
                </div>

                <div className="space-y-3 md:col-span-2">
                  <label className={`text-[10px] font-black text-royal/40 uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Email de Contact</label>
                  <div className="relative group flex gap-4">
                    <div className="relative flex-grow">
                      <Mail className={`absolute ${isRTL ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-royal/30 group-focus-within:text-terracotta transition-colors`} size={18} />
                      <input 
                        name="email"
                        required
                        type="email"
                        value={formData.email} 
                        onChange={handleInputChange}
                        className={`w-full p-4 bg-royal/5 rounded-2xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 font-medium ${isRTL ? 'pr-12 text-right' : 'pl-12 text-left'}`} 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Address Section */}
            <section className="bg-white p-10 rounded-[3rem] shadow-xl border border-royal/5 space-y-8">
               <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <MapPin size={24} className="text-terracotta" />
                  <h3 className="text-2xl font-serif italic text-royal font-bold">Adresse de Livraison / Atelier</h3>
               </div>
               
               <div className="space-y-3">
                  <label className={`text-[10px] font-black text-royal/40 uppercase tracking-widest block ${isRTL ? 'text-right' : 'text-left'}`}>Adresse détaillée</label>
                  <textarea 
                    name="address"
                    rows="3"
                    placeholder="Numéro, Rue, Quartier, Ville..."
                    value={formData.address}
                    onChange={handleInputChange}
                    className={`w-full p-4 bg-royal/5 rounded-2xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 font-medium resize-none ${isRTL ? 'text-right' : 'text-left'}`}
                  ></textarea>
               </div>
            </section>

            <div className={`flex ${isRTL ? 'justify-start' : 'justify-end'}`}>
              <button type="submit" className="bg-royal text-white px-12 py-5 rounded-full font-black text-[11px] uppercase tracking-widest hover:bg-terracotta transition-all shadow-xl hover:-translate-y-1">
                ENREGISTRER
              </button>
            </div>
            
          </form>
        </div>
      </div>
    </div>
  );
};
