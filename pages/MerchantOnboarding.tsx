
import React, { useState } from 'react';
import { CITIES, CATEGORIES } from '../constants';

export const MerchantOnboarding: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    storeName: '',
    city: '',
    category: '',
    shopifyUrl: '',
    email: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-8 shadow-inner animate-bounce">
          ✓
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Success! Your application is in.</h1>
        <p className="text-xl text-slate-600 mb-10">
          Our curation team will review your Shopify store within 48 hours. We'll send a verification email to <strong>{formData.email}</strong> once your listing is live.
        </p>
        <button 
          onClick={() => window.location.hash = ''}
          className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg"
        >
          Return to Marketplace
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-1">
          <h1 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">List Your Store</h1>
          <p className="text-slate-600 mb-8">
            Connect your local presence with your digital storefront. Join our directory and get found by local shoppers.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-4 shrink-0">1</div>
              <div>
                <h4 className="font-bold text-slate-900">Reach Local Buyers</h4>
                <p className="text-sm text-slate-500">Targeted traffic from shoppers in your specific city.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-4 shrink-0">2</div>
              <div>
                <h4 className="font-bold text-slate-900">Zero Integration</h4>
                <p className="text-sm text-slate-500">Just provide your Shopify link. No complex setup required.</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold mr-4 shrink-0">3</div>
              <div>
                <h4 className="font-bold text-slate-900">Featured Placement</h4>
                <p className="text-sm text-slate-500">Get 1 month of featured listing free upon verification.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Store Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="e.g. Urban Threads NYC"
                  value={formData.storeName}
                  onChange={(e) => setFormData({...formData, storeName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Business Email</label>
                <input 
                  required
                  type="email" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="hello@yourstore.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Base City</label>
                <select 
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                >
                  <option value="">Select City</option>
                  {CITIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Main Category</label>
                <select 
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option value="">Select Category</option>
                  {CATEGORIES.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Shopify Store URL</label>
              <div className="relative">
                <input 
                  required
                  type="url" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-12 py-3 focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="https://your-store.myshopify.com"
                  value={formData.shopifyUrl}
                  onChange={(e) => setFormData({...formData, shopifyUrl: e.target.value})}
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-500">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16.16 2.09c-.66 0-1.16.54-1.16 1.2s.5 1.16 1.16 1.16c.66 0 1.16-.54 1.16-1.16s-.5-1.2-1.16-1.2zM21 7l-7.3-1.63L11.5 1 9.3 5.37 2 7l1.7 6.4 1.3 1.3V23h14v-8.3l1.3-1.3L21 7zM9 19H7v-3h2v3zm4 0h-2v-3h2v3zm4 0h-2v-3h2v3z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-slate-400">Your store must be an active Shopify store.</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Store Description</label>
              <textarea 
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none min-h-[120px]" 
                placeholder="Tell shoppers about your local story and products..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              ></textarea>
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
              >
                Submit Store for Verification
              </button>
              <p className="text-center text-xs text-slate-400 mt-4">
                By submitting, you agree to our Terms of Use and Privacy Policy.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
