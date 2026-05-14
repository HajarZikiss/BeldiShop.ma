
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/index';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Contact } from './pages/Contact';
import { Journal } from './pages/Journal';
import { JournalDetail } from './pages/JournalDetail';
import { About } from './pages/About';
import { Auth } from './pages/Auth';
import { Wishlist } from './pages/Wishlist';
import { ScrollToTop } from './components/common/ScrollToTop';

const { HashRouter, Routes, Route, Link } = ReactRouterDOM;
const Router = HashRouter;

const App = () => {
  return (
    <Provider store={store}>
      <LanguageProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col">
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
                <Route path="*" element={
                  <div className="py-40 text-center space-y-6">
                    <h1 className="text-9xl font-serif text-royal/10 leading-none">404</h1>
                    <h2 className="text-3xl font-serif text-royal italic">Oups ! Trésor introuvable</h2>
                    <p className="text-royal/60 font-medium uppercase tracking-widest text-xs px-4">La page que vous cherchez n'existe pas ou a été déplacée.</p>
                    <Link to="/" className="inline-block bg-royal text-white px-12 py-4 rounded-full font-black text-[11px] uppercase tracking-widest hover:bg-terracotta transition-colors">
                      Retour à l'accueil
                    </Link>
                  </div>
                } />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </LanguageProvider>
    </Provider>
  );
};

export default App;
