
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/index.js';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { Header } from './components/layout/Header.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Home } from './pages/Home.jsx';
import { Products } from './pages/Products.jsx';
import { ProductDetail } from './pages/ProductDetail.jsx';
import { Cart } from './pages/Cart.jsx';
import { Contact } from './pages/Contact.jsx';
import { Journal } from './pages/Journal.jsx';
import { JournalDetail } from './pages/JournalDetail.jsx';
import { About } from './pages/About.jsx';
import { Auth } from './pages/Auth.jsx';
import { Wishlist } from './pages/Wishlist.jsx';
import { Profile } from './pages/Profile.jsx';
import { Orders } from './pages/Orders.jsx';
import { ArtisanDashboard } from './pages/ArtisanDashboard.jsx';
import { AdminLogin } from './pages/AdminLogin.jsx';
import { AdminDashboard } from './pages/AdminDashboard.jsx';
import { ScrollToTop } from './components/common/ScrollToTop.jsx';

const AppLayout = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-off-white">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/boutique" element={<Products />} />
          <Route path="/boutique/:id" element={<ProductDetail />} />
          <Route path="/panier" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:id" element={<JournalDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/profil" element={<Profile />} />
          <Route path="/commandes" element={<Orders />} />
          <Route path="/artisan-dashboard" element={<ArtisanDashboard />} />
          <Route path="*" element={
            <div className="py-40 text-center space-y-6">
              <h1 className="text-9xl font-serif text-royal/10 leading-none">404</h1>
              <h2 className="text-3xl font-serif text-royal italic">Oups ! Trésor introuvable</h2>
              <p className="text-royal/60 font-medium uppercase tracking-widest text-xs px-4">
                La page que vous cherchez n'existe pas ou a été déplacée.
              </p>
              <Link to="/" className="inline-block bg-royal text-white px-12 py-4 rounded-full font-black text-[11px] uppercase tracking-widest hover:bg-terracotta transition-colors">
                Retour à l'accueil
              </Link>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <LanguageProvider>
        <Router>
          <ScrollToTop />
          <AppLayout />
        </Router>
      </LanguageProvider>
    </Provider>
  );
};

export default App;
