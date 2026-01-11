
import React, { useMemo } from 'react';
import { StoreCard } from '../components/StoreCard';
import { MOCK_STORES, CITIES, CATEGORIES } from '../constants';

interface SearchResultsProps {
  city: string;
  category: string;
  onFilterChange: (city: string, category: string) => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({ city, category, onFilterChange }) => {
  const filteredStores = useMemo(() => {
    return MOCK_STORES.filter(store => {
      const matchesCity = !city || store.city.toLowerCase() === city.toLowerCase();
      const matchesCategory = !category || store.category.toLowerCase() === category.toLowerCase();
      return matchesCity && matchesCategory;
    });
  }, [city, category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row items-baseline justify-between mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">
            {category || 'All Categories'} in {city || 'Everywhere'}
          </h1>
          <p className="text-slate-500 mt-2">
            Showing {filteredStores.length} stores based on your selection
          </p>
        </div>

        <div className="flex flex-wrap gap-4 w-full md:w-auto">
          <select 
            value={city}
            onChange={(e) => onFilterChange(e.target.value, category)}
            className="flex-1 md:w-48 bg-white border border-slate-200 rounded-xl px-4 py-2.5 font-medium focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Cities</option>
            {CITIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
          <select 
            value={category}
            onChange={(e) => onFilterChange(city, e.target.value)}
            className="flex-1 md:w-48 bg-white border border-slate-200 rounded-xl px-4 py-2.5 font-medium focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
          </select>
        </div>
      </div>

      {filteredStores.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStores.map(store => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">No stores found</h2>
          <p className="text-slate-500 mb-8">We couldn't find any stores matching your filters in this area.</p>
          <button 
            onClick={() => onFilterChange('', '')}
            className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};
