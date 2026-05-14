import { useState, useEffect, useCallback } from 'react';
import { PRODUCTS as BASE_PRODUCTS, BLOG_POSTS as BASE_POSTS } from '../data/products.js';

const INITIAL_ORDERS = [
  { id: '#CMD-2041', client: 'Karim Benali', items: 'Tajine en Céramique ×2', total: 900, status: 'Livré', date: '12 Mai 2026' },
  { id: '#CMD-2040', client: 'Sofia Mansouri', items: 'Lanterne en Cuivre', total: 850, status: 'En cours', date: '11 Mai 2026' },
  { id: '#CMD-2039', client: 'Youssef Alami', items: 'Tapis Beni Ouarain', total: 3200, status: 'En attente', date: '10 Mai 2026' },
  { id: '#CMD-2038', client: 'Amina Rachidi', items: 'Pouf en Cuir ×3', total: 1950, status: 'Livré', date: '09 Mai 2026' },
  { id: '#CMD-2037', client: 'Omar Fassi', items: 'Théière Maillechort', total: 520, status: 'Annulé', date: '08 Mai 2026' },
];

const INITIAL_USERS = [
  { id: 1, name: 'Karim Benali', email: 'karim@email.com', role: 'client', orders: 5, joined: '01 Jan 2026' },
  { id: 2, name: 'Sofia Mansouri', email: 'sofia@email.com', role: 'artisan', orders: 0, joined: '15 Fév 2026' },
  { id: 3, name: 'Youssef Alami', email: 'youssef@email.com', role: 'client', orders: 12, joined: '20 Mar 2026' },
  { id: 4, name: 'Amina Rachidi', email: 'amina@email.com', role: 'client', orders: 3, joined: '05 Avr 2026' },
  { id: 5, name: 'Fatima Zahra', email: 'fatima@atelier.ma', role: 'artisan', orders: 0, joined: '12 Mai 2026' },
];

const INITIAL_SETTINGS = {
  siteName: 'BeldiShop.ma',
  description: "L'Artisanat Marocain d'Exception",
  email: 'contact@beldishop.ma',
  currency: 'MAD',
  phone: '+212 600 000 000',
  address: 'Médina, Marrakech',
};

function loadState(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function useAdminState() {
  const [products, setProducts] = useState(() => loadState('beldi_admin_products', BASE_PRODUCTS));
  const [orders, setOrders] = useState(() => loadState('beldi_admin_orders', INITIAL_ORDERS));
  const [users, setUsers] = useState(() => loadState('beldi_admin_users', INITIAL_USERS));
  const [posts, setPosts] = useState(() => loadState('beldi_admin_posts', BASE_POSTS));
  const [settings, setSettings] = useState(() => loadState('beldi_admin_settings', INITIAL_SETTINGS));

  useEffect(() => { saveState('beldi_admin_products', products); }, [products]);
  useEffect(() => { saveState('beldi_admin_orders', orders); }, [orders]);
  useEffect(() => { saveState('beldi_admin_users', users); }, [users]);
  useEffect(() => { saveState('beldi_admin_posts', posts); }, [posts]);
  useEffect(() => { saveState('beldi_admin_settings', settings); }, [settings]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/auth');
        if (response.ok) {
          const data = await response.json();
          const formattedUsers = data.map(u => ({
            id: u._id,
            name: u.name,
            email: u.email,
            role: 'client',
            orders: 0,
            joined: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
          }));
          setUsers(prev => {
            const existingEmails = new Set(prev.map(u => u.email));
            const newUsers = formattedUsers.filter(u => !existingEmails.has(u.email));
            return [...prev, ...newUsers];
          });
        }
      } catch (err) {
        console.error('Failed to fetch users from API:', err);
      }
    };
    fetchUsers();
  }, []);

  const addProduct = useCallback((p) => {
    setProducts(prev => [...prev, { ...p, id: Date.now(), rating: 0, image: p.image || '' }]);
  }, []);

  const updateProduct = useCallback((id, data) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  }, []);

  const updateOrderStatus = useCallback((id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  }, []);

  const deleteUser = useCallback((id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  }, []);

  const addPost = useCallback((post) => {
    setPosts(prev => [...prev, { ...post, id: Date.now() }]);
  }, []);

  const updatePost = useCallback((id, data) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  }, []);

  const deletePost = useCallback((id) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  }, []);

  const updateSettings = useCallback((data) => {
    setSettings(prev => ({ ...prev, ...data }));
  }, []);

  const stats = {
    revenue: orders.filter(o => o.status !== 'Annulé').reduce((s, o) => s + o.total, 0),
    totalOrders: orders.length,
    totalUsers: users.length,
    totalProducts: products.length,
  };

  return {
    products, addProduct, updateProduct, deleteProduct,
    orders, updateOrderStatus,
    users, deleteUser,
    posts, addPost, updatePost, deletePost,
    settings, updateSettings,
    stats,
  };
}
