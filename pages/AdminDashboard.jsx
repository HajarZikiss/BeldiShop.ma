import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, ShoppingBag, Users, FileText, Settings, Package } from 'lucide-react';
import { useAdminState } from '../hooks/useAdminState.js';
import { DashboardTab } from '../components/admin/DashboardTab.jsx';
import { ProductsTab } from '../components/admin/ProductsTab.jsx';
import { OrdersTab } from '../components/admin/OrdersTab.jsx';
import { UsersTab } from '../components/admin/UsersTab.jsx';
import { JournalTab } from '../components/admin/JournalTab.jsx';
import { SettingsTab } from '../components/admin/SettingsTab.jsx';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Produits', icon: ShoppingBag },
  { id: 'orders', label: 'Commandes', icon: Package },
  { id: 'users', label: 'Utilisateurs', icon: Users },
  { id: 'journal', label: 'Journal', icon: FileText },
  { id: 'settings', label: 'Paramètres', icon: Settings },
];

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const admin = useAdminState();

  useEffect(() => {
    try {
      const auth = JSON.parse(localStorage.getItem('beldi_admin_auth'));
      if (!auth || !auth.authenticated) { navigate('/admin'); }
    } catch { navigate('/admin'); }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('beldi_admin_auth');
    navigate('/admin');
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardTab stats={admin.stats} orders={admin.orders} products={admin.products} />;
      case 'products': return <ProductsTab products={admin.products} addProduct={admin.addProduct} updateProduct={admin.updateProduct} deleteProduct={admin.deleteProduct} />;
      case 'orders': return <OrdersTab orders={admin.orders} updateOrderStatus={admin.updateOrderStatus} />;
      case 'users': return <UsersTab users={admin.users} deleteUser={admin.deleteUser} />;
      case 'journal': return <JournalTab posts={admin.posts} addPost={admin.addPost} updatePost={admin.updatePost} deletePost={admin.deletePost} />;
      case 'settings': return <SettingsTab settings={admin.settings} updateSettings={admin.updateSettings} />;
      default: return <DashboardTab stats={admin.stats} orders={admin.orders} products={admin.products} />;
    }
  };

  return (
    <div className="min-h-screen bg-off-white flex">
      <aside className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-royal text-white flex flex-col transition-all duration-300 shrink-0`}>
        <div className="p-6 border-b border-white/10">
          {sidebarOpen ? (
            <div>
              <h2 className="text-2xl font-serif italic font-bold">BeldiShop</h2>
              <p className="text-[10px] text-saffron font-black uppercase tracking-widest mt-1">Admin Panel</p>
            </div>
          ) : (
            <div className="text-center text-saffron font-serif text-2xl font-bold italic">B</div>
          )}
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex items-center gap-3 w-full p-3 rounded-xl font-medium transition-all ${activeTab === id ? 'bg-white/10 text-white shadow-lg' : 'text-white/50 hover:bg-white/5 hover:text-white'}`}>
              <Icon size={20} className="shrink-0" />
              {sidebarOpen && <span className="text-sm">{label}</span>}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-red-500/20 text-white/50 hover:text-red-400 font-medium transition-colors">
            <LogOut size={20} className="shrink-0" />
            {sidebarOpen && <span className="text-sm">Déconnexion</span>}
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <header className="sticky top-0 z-10 bg-off-white/80 backdrop-blur-xl border-b border-royal/5 px-8 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-serif text-royal font-bold italic">{TABS.find(t => t.id === activeTab)?.label}</h1>
              <p className="text-royal/40 text-xs font-medium mt-0.5">{new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-xl hover:bg-royal/5 text-royal/40 hover:text-royal transition-colors lg:block hidden">
                <LayoutDashboard size={20} />
              </button>
              <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-royal/5 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-saffron flex items-center justify-center text-royal font-bold text-sm">A</div>
                <span className="text-sm font-bold text-royal hidden sm:block">Admin</span>
              </div>
            </div>
          </div>
        </header>
        <div className="p-8">{renderTab()}</div>
      </main>
    </div>
  );
};
