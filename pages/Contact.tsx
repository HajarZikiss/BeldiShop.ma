import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <div className="space-y-12">
          <div>
            <span className="text-terracotta font-bold uppercase tracking-widest text-xs mb-2 block">Contactez-nous</span>
            <h1 className="text-5xl md:text-6xl font-serif text-royal">Nous sommes à votre <span className="text-terracotta italic">écoute</span></h1>
            <p className="text-lg text-royal/60 mt-6 font-light leading-relaxed">
              Une question sur un produit, une commande ou envie d'en savoir plus sur nos artisans ? Notre équipe est là pour vous aider.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-8 bg-white rounded-3xl border border-royal/5 shadow-sm space-y-4">
              <div className="w-12 h-12 bg-saffron/10 text-saffron rounded-full flex items-center justify-center">
                <Phone size={24} />
              </div>
              <h4 className="text-xl font-serif text-royal font-bold">Appelez-nous</h4>
              <p className="text-royal/60 text-sm">Disponible du lun-sam de 9h à 18h.</p>
              <p className="text-royal font-bold">0735621899</p>
            </div>
            <div className="p-8 bg-white rounded-3xl border border-royal/5 shadow-sm space-y-4">
              <div className="w-12 h-12 bg-royal/10 text-royal rounded-full flex items-center justify-center">
                <Mail size={24} />
              </div>
              <h4 className="text-xl font-serif text-royal font-bold">Ecrivez-nous</h4>
              <p className="text-royal/60 text-sm">Nous répondons sous 24h ouvrées.</p>
              <div className="space-y-1">
                <p className="text-royal font-bold text-sm">info@beldishop.ma</p>
                <p className="text-royal font-bold text-sm">sales@beldishop.ma</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-8 bg-royal text-white rounded-3xl zellige-pattern">
            <MapPin size={32} className="text-saffron" />
            <div>
              <p className="font-serif text-xl">Notre Atelier Principal</p>
              <p className="text-white/60 font-light text-sm">12 Rue Bab Doukkala, Médina, Marrakech</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-3xl shadow-2xl border border-royal/5 relative">
          {sent ? (
            <div className="text-center py-20 space-y-6">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <Send size={32} />
              </div>
              <h3 className="text-3xl font-serif text-royal">Message envoyé !</h3>
              <p className="text-royal/60">Nous reviendrons vers vous dans les plus brefs délais.</p>
              <button onClick={() => setSent(false)} className="text-terracotta font-bold underline">Envoyer un autre message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-royal/60 uppercase">Prénom</label>
                  <input required type="text" className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20" placeholder="Ahmed" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-royal/60 uppercase">Nom</label>
                  <input required type="text" className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20" placeholder="Benali" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-royal/60 uppercase">Email</label>
                <input required type="email" className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20" placeholder="votre@email.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-royal/60 uppercase">Sujet</label>
                <select className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 appearance-none">
                  <option>Question sur un produit</option>
                  <option>Suivi de commande</option>
                  <option>Partenariat</option>
                  <option>Autre</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-royal/60 uppercase">Message</label>
                <textarea required rows={5} className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>
              <button type="submit" className="w-full bg-terracotta text-white py-5 rounded-full font-bold flex items-center justify-center space-x-3 hover:shadow-xl transition-all">
                <span>Envoyer le message</span>
                <Send size={18} />
              </button>
            </form>
          )}
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-saffron rounded-full animate-pulse opacity-50"></div>
        </div>
      </div>
    </div>
  );
};