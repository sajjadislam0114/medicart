
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import OrderHistory from './pages/OrderHistory';
import Management from './pages/Management';
import { CartProvider } from './store/CartContext';
import { InventoryProvider } from './store/InventoryContext';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'cart' | 'history' | 'manage'>('home');

  return (
    <InventoryProvider>
      <CartProvider>
        <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 md:pb-0">
          <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
          
          <main className="max-w-screen-xl mx-auto">
            {activeTab === 'home' && <Home setActiveTab={setActiveTab} />}
            {activeTab === 'manage' && <Management />}
            {activeTab === 'cart' && <Cart />}
            {activeTab === 'history' && <OrderHistory />}
          </main>

          <footer className="hidden md:block py-10 border-t border-slate-200 mt-20">
            <div className="max-w-screen-xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-slate-400 text-sm font-medium">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-800">MediCart</span>
                <span>&copy; 2024 Your Health Companion</span>
              </div>
              <div className="flex space-x-6">
                <a href="#" className="hover:text-teal-600 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-teal-600 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-teal-600 transition-colors">Customer Support</a>
              </div>
            </div>
          </footer>
        </div>
      </CartProvider>
    </InventoryProvider>
  );
};

export default App;
