
import React from 'react';
import { Store } from '../types';

interface StoreCardProps {
  store: Store;
}

export const StoreCard: React.FC<StoreCardProps> = ({ store }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <div className="h-3 bg-indigo-600/10 group-hover:bg-indigo-600 transition-colors"></div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-16 h-16 rounded-xl bg-slate-100 p-1 border border-slate-100 shadow-sm overflow-hidden">
            <img src={store.logoUrl} alt={store.name} className="w-full h-full object-cover" />
          </div>
          {store.isFeatured && (
            <span className="bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border border-amber-200 shadow-sm">
              Featured
            </span>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
          {store.name}
        </h3>
        
        <div className="flex items-center space-x-2 text-sm text-slate-500 mb-3">
          <span className="flex items-center">
            <span className="text-amber-400 mr-1">★</span> {store.rating}
          </span>
          <span>•</span>
          <span>{store.city}</span>
        </div>

        <p className="text-slate-600 text-sm line-clamp-2 mb-4 min-h-[40px]">
          {store.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {store.tags.map(tag => (
            <span key={tag} className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
              #{tag}
            </span>
          ))}
        </div>

        <a 
          href={store.shopifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-sm group-hover:shadow-md"
        >
          Visit Shopify Store
          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
      </div>
    </div>
  );
};
