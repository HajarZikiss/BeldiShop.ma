import React from 'react';
import { TrendingUp, DollarSign, ShoppingCart, UserCheck, BarChart3, Star } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, trend, color }) => (
  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-royal/5 space-y-4 hover:shadow-xl transition-all group">
    <div className="flex items-center justify-between">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color} group-hover:scale-110 transition-transform`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold">
          <TrendingUp size={14} />{trend}
        </span>
      )}
    </div>
    <div>
      <p className="text-[10px] font-black text-royal/40 uppercase tracking-widest">{label}</p>
      <p className="text-3xl font-serif text-royal font-bold mt-1">{value}</p>
    </div>
  </div>
);

const STATUS_STYLES = {
  'Livré': 'bg-green-50 text-green-700',
  'En cours': 'bg-saffron/20 text-saffron',
  'En attente': 'bg-blue-50 text-blue-700',
  'Annulé': 'bg-red-50 text-red-500',
};

export const DashboardTab = ({ stats, orders, products }) => (
  <div className="space-y-10 fade-in">
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <StatCard icon={DollarSign} label="Chiffre d'Affaires" value={`${stats.revenue.toLocaleString()} DH`} trend="+12.5%" color="bg-saffron/10 text-saffron" />
      <StatCard icon={ShoppingCart} label="Commandes" value={stats.totalOrders} trend="+8.2%" color="bg-terracotta/10 text-terracotta" />
      <StatCard icon={UserCheck} label="Utilisateurs" value={stats.totalUsers} trend="+3.1%" color="bg-royal/10 text-royal" />
      <StatCard icon={BarChart3} label="Produits" value={stats.totalProducts} color="bg-green-50 text-green-600" />
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-royal/5">
        <h3 className="text-xl font-serif text-royal font-bold italic mb-6">Commandes Récentes</h3>
        <div className="space-y-4">
          {orders.slice(0, 4).map((order) => (
            <div key={order.id} className="flex items-center justify-between py-3 border-b border-royal/5 last:border-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-royal/5 flex items-center justify-center text-royal font-bold text-sm">{order.client[0]}</div>
                <div>
                  <p className="font-medium text-royal text-sm">{order.client}</p>
                  <p className="text-xs text-royal/40">{order.id} — {order.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-terracotta text-sm">{order.total} MAD</p>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${STATUS_STYLES[order.status]}`}>{order.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-royal/5">
        <h3 className="text-xl font-serif text-royal font-bold italic mb-6">Produits Populaires</h3>
        <div className="space-y-4">
          {products.slice(0, 4).map((product) => (
            <div key={product.id} className="flex items-center justify-between py-3 border-b border-royal/5 last:border-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-royal/5 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                </div>
                <div>
                  <p className="font-medium text-royal text-sm">{product.name}</p>
                  <div className="flex items-center gap-1 mt-0.5"><Star size={12} className="text-saffron fill-saffron" /><span className="text-xs text-royal/40">{product.rating}</span></div>
                </div>
              </div>
              <p className="font-bold text-terracotta text-sm">{product.price} DH</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
