
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQuantity, clearCart } from '../store/cartSlice.js';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, CreditCard, CheckCircle, Package, MapPin, Calendar, Printer } from 'lucide-react';

const MOROCCAN_CITIES = [
  "Marrakech", "Casablanca", "Rabat", "Fès", "Tanger", "Agadir", "Meknès", "Oujda", 
  "Kenitra", "Tétouan", "Safi", "Mohammédia", "Temara", "El Jadida", "Beni Mellal"
].sort();

export const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [step, setStep] = useState(1);
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderData, setOrderData] = useState(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : 50;
  const total = subtotal + shipping;

  const handleOrder = (e) => {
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
    setTimeout(() => {
        dispatch(clearCart());
    }, 500);
  };

  if (isOrdered && orderData) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-royal/5">
          <div className="bg-royal p-12 text-center relative overflow-hidden zellige-pattern">
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-20 h-20 bg-saffron text-royal rounded-full flex items-center justify-center mb-6">
                <CheckCircle size={40} />
              </div>
              <h2 className="text-4xl font-serif text-white italic mb-2">Merci pour votre commande !</h2>
            </div>
          </div>
          <div className="p-12 space-y-12 text-center">
              <p className="text-xl font-serif text-royal">Votre numéro de commande est <strong>{orderData.orderNumber}</strong></p>
              <Link to="/boutique" className="inline-block bg-royal text-white px-12 py-4 rounded-full font-bold">Continuer mes achats</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0 && !isOrdered) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <ShoppingBag size={120} className="mx-auto text-royal/20 mb-8" />
        <h2 className="text-4xl font-serif text-royal mb-4">Votre panier est vide</h2>
        <Link to="/boutique" className="bg-terracotta text-white px-10 py-4 rounded-full font-bold inline-block">Découvrir nos produits</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {step === 1 ? (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-2xl flex items-center space-x-6 border border-royal/5 shadow-sm">
                  <div className="w-24 h-24 rounded-xl overflow-hidden">
                    <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start">
                      <h4 className="font-serif text-lg text-royal font-bold">{item.name}</h4>
                      <button onClick={() => dispatch(removeFromCart(item.id))} className="text-royal/30 hover:text-red-500">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center bg-royal/5 rounded-lg">
                        <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))} className="p-2"><Minus size={14} /></button>
                        <span className="w-8 text-center font-bold">{item.quantity}</span>
                        <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} className="p-2"><Plus size={14} /></button>
                      </div>
                      <span className="font-bold">{item.price * item.quantity} DH</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form onSubmit={handleOrder} className="bg-white p-8 rounded-2xl border border-royal/5 shadow-sm space-y-6">
              <h3 className="text-2xl font-serif text-royal mb-6">Informations de Livraison</h3>
              <input name="name" required className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none" placeholder="Nom Complet" />
              <input name="email" required type="email" className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none" placeholder="Email" />
              <input name="address" required className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none" placeholder="Adresse" />
              <select name="city" required className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none">
                <option value="">Sélectionnez votre ville</option>
                {MOROCCAN_CITIES.map(city => <option key={city} value={city}>{city}</option>)}
              </select>
              <input name="phone" required className="w-full p-4 bg-royal/5 rounded-xl border-none outline-none" placeholder="Téléphone" />
              <button type="submit" className="w-full bg-terracotta text-white py-5 rounded-full font-bold">Confirmer la Commande</button>
            </form>
          )}
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl border border-royal/5 shadow-sm sticky top-24">
            <h3 className="text-2xl font-serif text-royal mb-8">Résumé</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between"><span>Sous-total</span><span>{subtotal} DH</span></div>
              <div className="flex justify-between"><span>Livraison</span><span>{shipping} DH</span></div>
              <div className="h-[1px] bg-royal/10 my-4"></div>
              <div className="flex justify-between text-2xl font-serif font-bold"><span>Total</span><span>{total} DH</span></div>
            </div>
            {step === 1 && <button onClick={() => setStep(2)} className="w-full bg-royal text-white py-5 rounded-full font-bold">Commander</button>}
          </div>
        </div>
      </div>
    </div>
  );
};
