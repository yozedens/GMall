import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../store/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking the button
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="group block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <button 
          onClick={handleAddToCart}
          className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm text-gray-800 hover:text-primary active:scale-95 transition-all"
        >
          <Plus size={20} />
        </button>
      </div>
      <div className="p-3">
        <div className="flex items-center space-x-1 text-amber-400 text-xs mb-1">
          <Star size={12} fill="currentColor" />
          <span className="text-gray-500 font-medium">{product.rating}</span>
        </div>
        <h3 className="text-sm font-semibold text-gray-900 truncate">{product.name}</h3>
        <p className="text-sm font-bold text-gray-900 mt-1">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
