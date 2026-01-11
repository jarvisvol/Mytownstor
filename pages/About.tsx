
import React from 'react';

export const About: React.FC = () => {
  return (
    <div className="pb-20">
      <section className="bg-indigo-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold mb-6 tracking-tight">The Local Revolution</h1>
          <p className="text-xl text-indigo-100 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to bring local back to e-commerce. Discover the makers, bakers, and fashion creators right in your backyard.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Why Hyperlocal Matters</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              In a world of global giants, independent creators often get buried in search results. MyTownStore changes that by prioritizing geography and community.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              When you buy from a local merchant listed on our platform, you're not just getting a unique product; you're supporting local jobs, reducing shipping carbon footprints, and keeping your city's creative heart beating.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-bold text-indigo-600 mb-2">500+</h4>
                <p className="text-sm font-bold text-slate-900 uppercase tracking-wider">Active Stores</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-indigo-600 mb-2">20k+</h4>
                <p className="text-sm font-bold text-slate-900 uppercase tracking-wider">Happy Shoppers</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video bg-slate-200 rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/seed/community/800/600" alt="Local Community" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block max-w-[240px]">
              <p className="text-slate-900 font-bold italic">"Finally, a place where I can find all my favorite local New York brands in one spot."</p>
              <p className="text-slate-500 text-sm mt-2">— Sarah J., Shopper</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">How it Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-white rounded-3xl shadow-lg border border-slate-100 flex items-center justify-center text-3xl mx-auto mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                📍
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Pick Your City</h3>
              <p className="text-slate-500">Choose where you want to shop. We've mapped thousands of stores to their hometowns.</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-white rounded-3xl shadow-lg border border-slate-100 flex items-center justify-center text-3xl mx-auto mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                🛍️
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Browse Categories</h3>
              <p className="text-slate-500">From artisanal coffee to hand-stitched leather jackets, find exactly what you're looking for.</p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-white rounded-3xl shadow-lg border border-slate-100 flex items-center justify-center text-3xl mx-auto mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                🚀
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Shop Direct</h3>
              <p className="text-slate-500">Click to visit the merchant's official Shopify store. No middlemen, no extra fees.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
