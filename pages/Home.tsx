
import React, { useState } from 'react';
import { CATEGORIES, CITIES, MOCK_STORES } from '../constants';
import { StoreCard } from '../components/StoreCard';

interface HomeProps {
  onSearch: (city: string, category: string) => void;
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onSearch, onNavigate }) => {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const featuredStores = MOCK_STORES.filter(s => s.isFeatured);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
            Discover the best <br />
            <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
              Local Stores
            </span> in your city.
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Browse verified local Shopify merchants. Support your community, find unique products, and shop online with confidence.
          </p>

          <div className="max-w-4xl mx-auto bg-white p-2 rounded-2xl shadow-2xl border border-slate-100 flex flex-col md:flex-row gap-2">
            <div className="flex-1 relative group">
              <select 
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full h-14 pl-12 pr-4 rounded-xl border-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-slate-50 font-medium cursor-pointer"
              >
                <option value="">Select City</option>
                {CITIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
            </div>

            <div className="flex-1 relative">
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full h-14 pl-12 pr-4 rounded-xl border-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-slate-50 font-medium cursor-pointer"
              >
                <option value="">All Categories</option>
                {CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              </div>
            </div>

            <button 
              onClick={() => onSearch(selectedCity, selectedCategory)}
              className="bg-indigo-600 text-white h-14 px-8 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
            >
              Start Exploring
            </button>
          </div>

          <div className="mt-8 flex items-center justify-center space-x-4 text-sm text-slate-500">
            <span>Popular Cities:</span>
            {CITIES.slice(0, 3).map(c => (
              <button 
                key={c.id} 
                onClick={() => onSearch(c.name, '')}
                className="font-semibold text-slate-900 hover:text-indigo-600 hover:underline"
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Browse by Category</h2>
          <button 
            onClick={() => onSearch('', '')}
            className="text-indigo-600 font-semibold hover:underline"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map(cat => (
            <button 
              key={cat.id}
              onClick={() => onSearch('', cat.name)}
              className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:shadow-xl transition-all text-center"
            >
              <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl ${cat.color} flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform`}>
                {cat.icon}
              </div>
              <span className="font-bold text-slate-900 group-hover:text-indigo-600">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Stores */}
      <section className="bg-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Featured Merchants</h2>
              <p className="text-slate-500 mt-1">Our top-rated local shops this week.</p>
            </div>
            <button 
              onClick={() => onSearch('', '')}
              className="text-indigo-600 font-semibold hover:underline"
            >
              See More
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredStores.map(store => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        </div>
      </section>

      {/* Merchant CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2rem] p-8 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Own a Shopify store?</h2>
          <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto relative z-10">
            Join 500+ local merchants reaching thousands of shoppers in their city. List your store for free and start driving targeted local traffic today.
          </p>
          <div className="flex flex-col sm:row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 relative z-10">
            <button 
              onClick={() => onNavigate('onboarding')}
              className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold hover:bg-indigo-50 transition-all shadow-lg active:scale-95"
            >
              List My Store Now
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className="bg-indigo-500/20 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
