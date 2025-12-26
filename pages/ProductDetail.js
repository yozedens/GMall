import React from 'react';
import { html } from 'htm/react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Heart, Share2, ShoppingCart, Check } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants.js';
import { useCart } from '../store/CartContext.js';
import AIAssistant from '../components/AIAssistant.js';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, items } = useCart();
  
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const isInCart = items.some(item => item.id === id);

  if (!product) {
    return html`<div className="p-8 text-center">Product not found</div>`;
  }

  return html`
    <div className="pb-24 bg-white min-h-screen">
      {/* Nav Actions */}
      <div className="fixed top-0 left-0 right-0 p-4 flex justify-between z-10 pointer-events-none">
        <button 
          onClick=${() => navigate(-1)} 
          className="pointer-events-auto w-10 h-10 bg-white/80 backdrop-blur-md rounded-full shadow-sm flex items-center justify-center text-gray-700 hover:bg-white"
        >
          <${ArrowLeft} size=${20} />
        </button>
        <div className="flex gap-3 pointer-events-auto">
          <button className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full shadow-sm flex items-center justify-center text-gray-700 hover:bg-white hover:text-red-500 transition-colors">
            <${Heart} size=${20} />
          </button>
          <button className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full shadow-sm flex items-center justify-center text-gray-700 hover:bg-white">
            <${Share2} size=${20} />
          </button>
        </div>
      </div>

      {/* Image */}
      <div className="w-full h-[45vh] bg-gray-100 relative">
        <img src=${product.image} alt=${product.name} className="w-full h-full object-cover" />
      </div>

      {/* Content */}
      <div className="px-5 py-6 -mt-6 bg-white rounded-t-3xl relative z-0">
        <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
        
        <div className="flex justify-between items-start mb-2">
          <div>
             <span className="text-primary text-xs font-bold uppercase tracking-wide bg-indigo-50 px-2 py-1 rounded-md">${product.category}</span>
             <h1 className="text-2xl font-bold text-gray-900 mt-2 leading-tight">${product.name}</h1>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xl font-bold text-gray-900">$${product.price.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <div className="flex text-amber-400">
            ${[...Array(5)].map((_, i) => html`
              <${Star} key=${i} size=${14} fill=${i < Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth=${2.5} />
            `)}
          </div>
          <span className="text-sm text-gray-500 font-medium">(${product.reviewCount} reviews)</span>
        </div>

        <div className="prose prose-sm text-gray-600 mb-6 leading-relaxed">
          <p>${product.description}</p>
        </div>

        {/* Features */}
        <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
          <div className="grid grid-cols-2 gap-3">
            ${product.features.map(feature => html`
              <div key=${feature} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-2 rounded-lg">
                <${Check} size=${14} className="text-green-500" />
                <span>${feature}</span>
              </div>
            `)}
          </div>
        </div>

        {/* AI Section */}
        <${AIAssistant} product=${product} />

      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 shadow-lg pb-safe">
        <button 
          onClick=${() => addToCart(product)}
          className=${`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg transition-all ${
            isInCart 
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-900 text-white hover:bg-gray-800 active:scale-[0.98]'
          }`}
        >
          ${isInCart ? html`
              <${Check} size=${20} /> Added to Cart
          ` : html`
              <${ShoppingCart} size=${20} /> Add to Cart
          `}
        </button>
      </div>
    </div>
  `;
};

export default ProductDetail;