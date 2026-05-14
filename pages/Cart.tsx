
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
// Fix: Use namespace import for react-router-dom to resolve "no exported member" errors in some environments
import * as ReactRouterDOM from 'react-router-dom';
import { RootState } from '../store';
import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CreditCard, Truck as TruckIcon, CheckCircle, Package, MapPin, Calendar, Printer } from 'lucide-react';

const { Link } = ReactRouterDOM as any;

const MOROCCAN_CITIES = [
  "Marrakech", "Casablanca", "Rabat", "Fès", "Tanger", "Agadir", "Meknès", "Oujda", 
  "Kenitra", "Tétouan", "Safi", "Mohammédia", "Temara", "El Jadida", "Beni Mellal", 
  "Nador", "Taza", "Settat", "Khouribga", "Ksar El Kebir", "Larache", "Khémisset", 
  "Guelmim", "Berrechid", "Oued Zem", "Fquih Ben Salah", "Taourirt", "Berkane", 
  "Sidi Slimane", "Errachidia", "Taroudant", "Ouarzazate", "Al Hoceima", "Tiznit", 
  "Fnideq", "Azrou", "Midelt", "Chefchaouen", "Dakhla", "Laâyoune", "Essaouira", "Asilah"
].sort();

export const Cart: React.FC = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const [step, setStep] = useState(1);
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderData, setOrderData] = useState<any>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : 50;
  const total = subtotal + shipping;

  const handleOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      address: formData.get('address'),
      city: formData.get('city'),
      phone: formData.get('phone'),
      items: [...cartItems],
      total: total,
      subtotal: subtotal,
      shipping: shipping,
      orderNumber: `BELDI-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
    };
    
    setOrderData(data);
    setIsOrdered(true);
    // Clear cart after a small delay to ensure UI transition is smooth
    setTimeout(() => {
        dispatch(clearCart());
    }, 500);
  };

  if (isOrdered && orderData) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-royal/5">
          {/* Header Section */}
          <div className="bg-royal p-12 text-center relative overflow-hidden zellige-pattern">
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 bg-saffron text-royal rounded-full flex items-center justify-center mb-6 shadow-2xl animate-bounce">
                <CheckCircle size={40} />
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-white italic mb-2">Merci pour votre commande !</h2>
              <p className="text-saffron font-black uppercase tracking-[0.3em] text-[10px]">Votre trésor est en route</p>
            </div>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-royal/40"></div>
          </div>

          <div className="p-8 md:p-12 space-y-12">
            {/* Order Info Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-royal/5">
               <div className="space-y-1">
                 <p className="text-[10px] font-black text-royal/30 uppercase tracking-widest">N° de Commande</p>
                 <p className="text-sm font-bold text-royal">{orderData.orderNumber}</p>
               </div>
               <div className="space-y-1">
                 <p className="text-[10px] font-black text-royal/30 uppercase tracking-widest">Date</p>
                 <p className="text-sm font-bold text-royal">{orderData.date}</p>
               </div>
               <div className="space-y-1">
                 <p className="text-[10px] font-black text-royal/30 uppercase tracking-widest">Total</p>
                 <p className="text-sm font-bold text-terracotta">{orderData.total} DH</p>
               </div>
               <div className="space-y-1">
                 <p className="text-[10px] font-black text-royal/30 uppercase tracking-widest">Paiement</p>
                 <p className="text-sm font-bold text-royal">À la livraison</p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {/* Items Summary */}
              <div className="space-y-8">
                <h3 className="text-xl font-serif text-royal flex items-center gap-3">
                  <Package size={20} className="text-terracotta" /> 
                  Récapitulatif des articles
                </h3>
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                  {orderData.items.map((item: any) => (
                    <div key={item.id} className="flex items-center gap-4 bg-royal/5 p-4 rounded-2xl">
                      <img src={item.image} className="w-16 h-16 object-cover rounded-xl" alt="" />
                      <div className="flex-grow">
                        <p className="text-sm font-bold text-royal line-clamp-1">{item.name}</p>
                        <p className="text-[10px] text-royal/40 font-bold uppercase tracking-widest">Quantité: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-black text-royal">{item.price * item.quantity} DH</p>
                    </div>
                  ))}
                </div>
                <div className="pt-6 border-t border-dashed border-royal/10 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-royal/40 uppercase">
                    <span>Sous-total</span>
                    <span>{orderData.subtotal} DH</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-royal/40 uppercase">
                    <span>Livraison</span>
                    <span>{orderData.shipping === 0 ? "Gratuit" : `${orderData.shipping} DH`}</span>
                  </div>
                  <div className="flex justify-between text-xl font-serif text-royal pt-2">
                    <span>Total payé</span>
                    <span className="font-bold">{orderData.total} DH</span>
                  </div>
                </div>
              </div>

              {/* Shipping & Next Steps */}
              <div className="space-y-12">
                <div className="space-y-6">
                  <h3 className="text-xl font-serif text-royal flex items-center gap-3">
                    <MapPin size={20} className="text-terracotta" /> 
                    Adresse de livraison
                  </h3>
                  <div className="bg-white border border-royal/5 p-6 rounded-2xl shadow-sm space-y-2">
                    <p className="font-bold text-royal">{orderData.name}</p>
                    <p className="text-sm text-royal/60">{orderData.address}</p>
                    <p className="text-sm text-royal/60">{orderData.city}, Maroc</p>
                    <p className="text-sm text-royal/60 font-medium">{orderData.phone}</p>
                  </div>
                </div>

                <div className="bg-saffron/10 p-8 rounded-[2rem] border border-saffron/20 space-y-4">
                  <h4 className="text-xs font-black text-royal uppercase tracking-widest flex items-center gap-2">
                    <Calendar size={14} /> Et maintenant ?
                  </h4>
                  <ul className="space-y-3 text-xs text-royal/70 font-medium leading-relaxed">
                    <li className="flex gap-2">
                      <span className="text-terracotta">•</span>
                      Vous allez recevoir un email récapitulatif à {orderData.email}.
                    </li>
                    <li className="flex gap-2">
                      <span className="text-terracotta">•</span>
                      Notre artisan prépare votre colis avec soin.
                    </li>
                    <li className="flex gap-2">
                      <span className="text-terracotta">•</span>
                      Un livreur vous contactera par téléphone pour la remise.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-12 border-t border-royal/5">
              <button onClick={() => window.print()} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-royal/40 hover:text-royal transition-colors">
                <Printer size={16} /> Imprimer le reçu
              </button>
              <Link to="/boutique" className="w-full sm:w-auto bg-royal text-white px-12 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-terracotta transition-all shadow-xl text-center">
                Continuer mes achats
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0 && !isOrdered) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="mb-8 flex justify-center text-royal/20">
          <ShoppingBag size={120} />
        </div>
        <h2 className="text-4xl font-serif text-royal mb-4">Votre panier est vide</h2>
        <p className="text-royal/60 mb-12">Il semble que vous n'ayez pas encore trouvé votre trésor artisanal.</p>
        <Link to="/boutique" className="bg-terracotta text-white px-10 py-4 rounded-full font-bold inline-block hover:shadow-xl transition-all">
          Découvrir nos produits
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-center mb-12 space-x-8">
        <div className={`flex items-center space-x-3 ${step >= 1 ? 'text-terracotta' : 'text-royal/20'}`}>
          <span className={`w-8 h-8 rounded-full flex items-center justify-center border-2 font-bold ${step >= 1 ? 'border-terracotta' : 'border-royal/20'}`}>1</span>
          <span className="font-bold hidden sm:inline">Récapitulatif</span>
        </div>
        <div className="w-16 h-[2px] bg-royal/10"></div>
        <div className={`flex items-center space-x-3 ${step >= 2 ? 'text-terracotta' : 'text-royal/20'}`}>
          <span className={`w-8 h-8 rounded-full flex items-center justify-center border-2 font-bold ${step >= 2 ? 'border-terracotta' : 'border-royal/20'}`}>2</span>
          <span className="font-bold hidden sm:inline">Livraison</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Flow */}
        <div className="lg:col-span-2 space-y-6">
          {step === 1 ? (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white p-4 sm:p-6 rounded-2xl flex items-center space-x-6 border border-royal/5 shadow-sm">
                  <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                    <img src={item.image} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-serif text-lg text-royal font-bold">{item.name}</h4>
                      <button 
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="text-royal/30 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center bg-royal/5 rounded-lg">
                          <button 
                            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                            className="p-2 hover:text-terracotta"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center font-bold text-royal">{item.quantity}</span>
                          <button 
                            onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                            className="p-2 hover:text-terracotta"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="text-xs text-royal/40 uppercase tracking-widest">{item.category}</span>
                      </div>
                      <span className="font-bold text-royal text-lg">{item.price * item.quantity} DH</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form onSubmit={handleOrder} className="bg-white p-8 rounded-2xl border border-royal/5 shadow-sm space-y-6">
              <h3 className="text-2xl font-serif text-royal mb-6">Informations de Livraison</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-royal/60 uppercase">Nom Complet</label>
                  <input name="name" required type="text" className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20" placeholder="Ex: Ahmed Benali" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-royal/60 uppercase">Email</label>
                  <input name="email" required type="email" className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20" placeholder="ahmed@example.com" />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-royal/60 uppercase">Adresse</label>
                  <input name="address" required type="text" className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20" placeholder="Numéro, Rue, Quartier..." />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-royal/60 uppercase">Ville</label>
                  <div className="relative">
                    <select name="city" required className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20 appearance-none">
                      <option value="">Sélectionnez votre ville</option>
                      {MOROCCAN_CITIES.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-royal/30">
                      <ArrowRight size={16} className="rotate-90" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-royal/60 uppercase">Téléphone</label>
                  <input name="phone" required type="tel" className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none focus:ring-2 focus:ring-terracotta/20" placeholder="+212 ..." />
                </div>
              </div>

              <div className="pt-8">
                <h3 className="text-xl font-serif text-royal mb-6 flex items-center gap-2">
                    <CreditCard size={20} className="text-terracotta" /> Paiement à la livraison
                </h3>
                <div className="bg-royal/5 p-4 rounded-xl text-sm text-royal/60 leading-relaxed">
                    Nous acceptons le paiement en espèces lors de la réception de votre colis. Une option simple et sécurisée pour vous.
                </div>
              </div>

              <div className="flex justify-between items-center pt-8">
                <button type="button" onClick={() => setStep(1)} className="text-royal font-bold underline">Retour</button>
                <button type="submit" className="bg-terracotta text-white px-10 py-4 rounded-full font-bold hover:shadow-xl transition-all flex items-center space-x-2">
                  <span>Confirmer la Commande</span>
                  <CheckCircle size={18} />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl border border-royal/5 shadow-sm sticky top-24">
            <h3 className="text-2xl font-serif text-royal mb-8">Résumé</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-royal/60">
                <span>Sous-total</span>
                <span>{subtotal} DH</span>
              </div>
              <div className="flex justify-between text-royal/60">
                <span>Livraison</span>
                <span className={shipping === 0 ? "text-green-600 font-bold" : ""}>{shipping === 0 ? "GRATUIT" : `${shipping} DH`}</span>
              </div>
              <div className="h-[1px] bg-royal/10 my-4"></div>
              <div className="flex justify-between text-2xl font-serif text-royal font-bold">
                <span>Total</span>
                <span>{total} DH</span>
              </div>
            </div>

            {step === 1 && (
              <button 
                onClick={() => setStep(2)}
                className="w-full bg-royal text-white py-5 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-royal/90 transition-all shadow-xl group"
              >
                <span>Passer à la livraison</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            )}

            <div className="mt-8 space-y-4">
                <div className="flex items-center space-x-3 text-xs text-royal/40">
                    <TruckIcon size={14} className="text-terracotta" />
                    <span>Livraison prévue sous 48h-72h</span>
                </div>
                <div className="flex items-center space-x-3 text-xs text-royal/40">
                    <CheckCircle size={14} className="text-terracotta" />
                    <span>Article(s) authentique(s) vérifié(s)</span>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
