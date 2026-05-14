
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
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
              <p className="text-royal font-bold">0735621899</p>
            </div>
            <div className="p-8 bg-white rounded-3xl border border-royal/5 shadow-sm space-y-4">
              <div className="w-12 h-12 bg-royal/10 text-royal rounded-full flex items-center justify-center">
                <Mail size={24} />
              </div>
              <h4 className="text-xl font-serif text-royal font-bold">Ecrivez-nous</h4>
              <p className="text-royal font-bold text-sm">info@beldishop.ma</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-3xl shadow-2xl border border-royal/5">
          {sent ? (
            <div className="text-center py-20">
              <h3 className="text-3xl font-serif text-royal">Message envoyé !</h3>
              <p className="text-royal/60">Nous reviendrons vers vous rapidement.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input required className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none" placeholder="Nom" />
              <input required type="email" className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none" placeholder="Email" />
              <textarea required rows={5} className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none resize-none" placeholder="Votre message"></textarea>
              <button type="submit" className="w-full bg-terracotta text-white py-5 rounded-full font-bold">Envoyer le message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
