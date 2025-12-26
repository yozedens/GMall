import React, { useState, useMemo } from 'react';
import { html } from 'htm/react';
import { Search as SearchIcon, X, SlidersHorizontal } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants.js';
import ProductCard from '../components/ProductCard.js';

const SearchPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const results = useMemo(() => {
    if (!searchTerm) return [];
    const lower = searchTerm.toLowerCase();
    return MOCK_PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(lower) || 
      p.description.toLowerCase().includes(lower) ||
      p.category.toLowerCase().includes(lower)
    );
  }, [searchTerm]);

  return html`
    <div className="pb-24 min-h-screen bg-gray-50">
      <div className="sticky top-0 bg-white z-40 border-b border-gray-100">
        <div className="p-4 flex items-center gap-3">
          <div className="flex-1 relative">
            <${SearchIcon} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size=${18} />
            <input
              autoFocus
              type="text"
              value=${searchTerm}
              onChange=${(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-gray-100 rounded-xl pl-10 pr-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
            />
            ${searchTerm && html`
              <button 
                onClick=${() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <${X} size=${16} />
              </button>
            `}
          </div>
          <button className="p-2.5 bg-gray-100 rounded-xl text-gray-600">
            <${SlidersHorizontal} size=${20} />
          </button>
        </div>
      </div>

      <div className="p-4">
        ${!searchTerm && html`
          <div className="text-center mt-20">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <${SearchIcon} size=${32} />
            </div>
            <h3 className="text-gray-900 font-medium">Start searching</h3>
            <p className="text-gray-500 text-sm mt-1">Find your next favorite item</p>
            
            <div className="mt-8 text-left">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Popular Terms</p>
              <div className="flex flex-wrap gap-2">
                ${['Headphones', 'Backpack', 'Cotton', 'Coffee'].map(term => html`
                  <button 
                    key=${term}
                    onClick=${() => setSearchTerm(term)}
                    className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-600"
                  >
                    ${term}
                  </button>
                `)}
              </div>
            </div>
          </div>
        `}

        ${searchTerm && results.length === 0 && html`
          <div className="text-center mt-20">
            <p className="text-gray-500">No results found for "${searchTerm}"</p>
          </div>
        `}

        ${searchTerm && results.length > 0 && html`
          <div className="grid grid-cols-2 gap-4">
            ${results.map(product => html`
              <${ProductCard} key=${product.id} product=${product} />
            `)}
          </div>
        `}
      </div>
    </div>
  `;
};

export default SearchPage;