import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { Package, ChevronRight, Clock, CheckCircle, Truck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

export const Orders = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { t, isRTL, language } = useLanguage();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isAuthenticated) navigate('/auth');
  }, [isAuthenticated, navigate]);

  const mockOrders = [
    { id: 'BELDI-92813', date: '12 Mars 2025', total: 1250, status: 'shipped', items: 2 },
    { id: 'BELDI-84102', date: '28 Février 2025', total: 450, status: 'delivered', items: 1 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 fade-in">
      <div className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
        <h1 className="text-5xl md:text-7xl font-serif text-royal font-bold italic">{t.orders.title}</h1>
        <p className="text-royal/40 font-black uppercase tracking-widest text-xs mt-4">Suivi de vos trésors Beldi</p>
      </div>

      <div className="space-y-6">
        {mockOrders.length > 0 ? (
          mockOrders.map((order) => (
            <div key={order.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-royal/5 hover:border-terracotta/20 transition-all group zellige-pattern">
              <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
                <div className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
                  <div className="w-16 h-16 bg-royal/5 text-royal rounded-2xl flex items-center justify-center shrink-0">
                    <Package size={28} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black text-royal/30 uppercase tracking-widest">N° {order.id}</p>
                    <h3 className="text-xl font-serif font-bold text-royal italic">Commande du {order.date}</h3>
                    <p className="text-sm text-royal/60">{order.items} article(s) • <span className="font-bold text-royal">{order.total} DH</span></p>
                  </div>
                </div>

                <div className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest ${order.status === 'shipped' ? 'bg-saffron/10 text-saffron' : 'bg-green-50/10 text-green-600'}`}>
                    {order.status === 'shipped' ? <Truck size={14} /> : <CheckCircle size={14} />}
                    {t.orders.status[order.status]}
                  </div>
                  <button className="w-12 h-12 rounded-full border border-royal/10 flex items-center justify-center text-royal group-hover:bg-royal group-hover:text-white transition-all">
                    <ChevronRight size={20} className={isRTL ? 'rotate-180' : ''} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="py-24 text-center bg-white rounded-[3rem] border border-royal/5 space-y-8">
            <Clock size={64} className="mx-auto text-royal/10" />
            <h3 className="text-3xl font-serif italic text-royal/40">{t.orders.empty}</h3>
            <Link to="/boutique" className="inline-block bg-royal text-white px-12 py-4 rounded-full font-black text-[10px] uppercase tracking-widest">Explorer le Magasin</Link>
          </div>
        )}
      </div>
    </div>
  );
};
