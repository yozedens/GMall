import React from 'react';
import { html } from 'htm/react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../store/CartContext.js';

const BottomNav = () => {
  const location = useLocation();
  const { cartCount } = useCart();

  const isActive = (path) => location.pathname === path;

  return html`
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
      <div className="flex justify-around items-center h-16">
        <${Link} to="/" className=${`flex flex-col items-center p-2 ${isActive('/') ? 'text-primary' : 'text-gray-500'}`}>
          <${Home} size=${24} />
          <span className="text-xs mt-1">Home</span>
        <//>
        <${Link} to="/search" className=${`flex flex-col items-center p-2 ${isActive('/search') ? 'text-primary' : 'text-gray-500'}`}>
          <${Search} size=${24} />
          <span className="text-xs mt-1">Search</span>
        <//>
        <${Link} to="/cart" className=${`flex flex-col items-center p-2 relative ${isActive('/cart') ? 'text-primary' : 'text-gray-500'}`}>
          <div className="relative">
            <${ShoppingBag} size=${24} />
            ${cartCount > 0 && html`
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                ${cartCount > 9 ? '9+' : cartCount}
              </span>
            `}
          </div>
          <span className="text-xs mt-1">Cart</span>
        <//>
        <${Link} to="/profile" className=${`flex flex-col items-center p-2 ${isActive('/profile') ? 'text-primary' : 'text-gray-500'}`}>
          <${User} size=${24} />
          <span className="text-xs mt-1">Profile</span>
        <//>
      </div>
    </nav>
  `;
};

export default BottomNav;