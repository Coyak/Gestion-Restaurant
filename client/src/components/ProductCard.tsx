import React from 'react';
import type { Product } from '../types';
import { Leaf, Wheat, Award } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ${
        !product.isAvailable ? 'opacity-70 bg-slate-50' : ''
      }`}
    >
      {/* Image Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Unavailable Badge */}
        {!product.isAvailable && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center">
            <span className="bg-rose-600 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">
              Agotado Temporalmente
            </span>
          </div>
        )}

        {/* Category Badge */}
        {product.category && (
          <div className="absolute top-3 left-3">
            <span className="bg-slate-900/80 backdrop-blur-md text-white text-xs font-medium px-2.5 py-1 rounded-lg shadow-sm">
              {product.category.name}
            </span>
          </div>
        )}

        {/* Dietary Badges */}
        <div className="absolute bottom-3 right-3 flex items-center space-x-1.5">
          {product.isVegan && (
            <span
              className="bg-emerald-500/90 text-white text-xs font-semibold px-2 py-0.5 rounded-md flex items-center space-x-1 shadow-sm backdrop-blur-xs"
              title="Vegano"
            >
              <Leaf className="w-3 h-3" />
              <span>Vegano</span>
            </span>
          )}
          {product.isVegetarian && !product.isVegan && (
            <span
              className="bg-emerald-600/90 text-white text-xs font-semibold px-2 py-0.5 rounded-md flex items-center space-x-1 shadow-sm backdrop-blur-xs"
              title="Vegetariano"
            >
              <Leaf className="w-3 h-3" />
              <span>Veg.</span>
            </span>
          )}
          {product.isGlutenFree && (
            <span
              className="bg-amber-500/90 text-white text-xs font-semibold px-2 py-0.5 rounded-md flex items-center space-x-1 shadow-sm backdrop-blur-xs"
              title="Sin Gluten"
            >
              <Wheat className="w-3 h-3" />
              <span>Sin Gluten</span>
            </span>
          )}
        </div>
      </div>

      {/* Details Container */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2 gap-2">
            <h3 className="font-bold text-lg text-slate-900 leading-snug group-hover:text-brand-primary transition-colors">
              {product.name}
            </h3>
            <span className="font-extrabold text-base text-brand-primary whitespace-nowrap bg-brand-primary/10 px-2.5 py-1 rounded-xl">
              {formatPrice(product.price)}
            </span>
          </div>
          <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed font-normal">
            {product.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
          <span className="flex items-center space-x-1">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>Receta Exclusiva</span>
          </span>
          <span className={product.isAvailable ? 'text-emerald-600 font-medium' : 'text-slate-400'}>
            {product.isAvailable ? '● Disponible' : '○ No disponible'}
          </span>
        </div>
      </div>
    </div>
  );
};
