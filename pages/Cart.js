import React from 'react';
import { html } from 'htm/react';
import { useCart } from '../store/CartContext.js';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (items.length === 0) {
    return html`
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 pb-24">
        <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-primary mb-6">
          <${Trash2} size=${32} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 text-center mb-8">Looks like you haven't added anything to your cart yet.</p>
        <${Link} to="/" className="px-8 py-3 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/30">
          Start Shopping
        <//>
      </div>
    `;
  }

  return html`
    <div className="pb-40 min-h-screen bg-gray-50">
      <div className="sticky top-0 bg-white p-4 border-b border-gray-100 z-10">
        <h1 className="text-xl font-bold text-gray-900">Shopping Cart <span className="text-gray-400 font-normal text-sm">(${items.length} items)</span></h1>
      </div>

      <div className="p-4 space-y-4">
        ${items.map(item => html`
          <div key=${item.id} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex gap-4">
            <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
              <img src=${item.image} alt=${item.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">${item.name}</h3>
                <p className="text-gray-500 text-xs mt-0.5">${item.category}</p>
              </div>
              <div className="flex justify-between items-end">
                <span className="font-bold text-gray-900">$${(item.price * item.quantity).toFixed(2)}</span>
                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                  <button 
                    onClick=${() => updateQuantity(item.id, -1)}
                    className="p-1 hover:bg-white rounded-md transition-colors"
                    disabled=${item.quantity <= 1}
                  >
                    <${Minus} size=${14} className=${item.quantity <= 1 ? 'text-gray-300' : 'text-gray-600'} />
                  </button>
                  <span className="w-8 text-center text-xs font-semibold">${item.quantity}</span>
                  <button 
                    onClick=${() => updateQuantity(item.id, 1)}
                    className="p-1 hover:bg-white rounded-md transition-colors"
                  >
                    <${Plus} size=${14} className="text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
            <button 
              onClick=${() => removeFromCart(item.id)}
              className="text-gray-400 hover:text-red-500 p-1 self-start"
            >
              <${Trash2} size=${18} />
            </button>
          </div>
        `)}
      </div>

      {/* Checkout Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-20 mb-16">
        <div className="flex justify-between items-center mb-3 text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span className="font-bold text-gray-900 text-lg">$${cartTotal.toFixed(2)}</span>
        </div>
        <button className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-[0.98] transition-all">
          Proceed to Checkout <${ArrowRight} size=${18} />
        </button>
      </div>
    </div>
  `;
};

export default Cart;