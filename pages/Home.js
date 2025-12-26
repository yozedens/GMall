import React, { useState } from 'react';
import { html } from 'htm/react';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants.js';
import ProductCard from '../components/ProductCard.js';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  return html`
    <div className="pb-24">
      {/* Header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md z-40 px-4 py-3 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            GeminiShop
          </h1>
          <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden">
            <img src="https://picsum.photos/100/100" alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
        
        {/* Fake Search Input (Navigates to Search) */}
        <${Link} to="/search" className="block w-full bg-gray-100 rounded-xl px-4 py-2.5 text-gray-500 text-sm flex items-center gap-2">
          <${Search} size=${16} />
          <span>Search specifically for...</span>
        <//>
      </header>

      {/* Hero Banner */}
      <div className="mx-4 mt-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium mb-2">New Season</span>
          <h2 className="text-2xl font-bold mb-2">Summer Collection</h2>
          <p className="text-indigo-100 text-sm mb-4 max-w-[70%]">Discover the latest trends powered by AI styling.</p>
          <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm active:scale-95 transition-transform">
            Shop Now
          </button>
        </div>
        <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-y-1/4 translate-x-1/4"></div>
      </div>

      {/* Categories */}
      <div className="mt-6">
        <div className="flex overflow-x-auto space-x-2 px-4 pb-2 no-scrollbar">
          ${CATEGORIES.map(cat => html`
            <button
              key=${cat}
              onClick=${() => setActiveCategory(cat)}
              className=${`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-white border border-gray-200 text-gray-600'
              }`}
            >
              ${cat}
            </button>
          `)}
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg text-gray-900">Featured Items</h3>
          <span className="text-primary text-sm font-medium">See All</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          ${filteredProducts.map(product => html`
            <${ProductCard} key=${product.id} product=${product} />
          `)}
        </div>
      </div>
    </div>
  `;
};

export default Home;