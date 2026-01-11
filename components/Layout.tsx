
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div 
              className="flex items-center cursor-pointer" 
              onClick={() => onNavigate('')}
            >
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                MyTownStore
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => onNavigate('')}
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
              >
                Home
              </button>
              <button 
                onClick={() => onNavigate('about')}
                className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => onNavigate('onboarding')}
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg active:scale-95"
              >
                List Your Store
              </button>
            </div>

            <div className="md:hidden">
              <button className="p-2 text-slate-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-bold text-white mb-4 block">MyTownStore</span>
              <p className="max-w-xs text-slate-400">
                The world's first hyperlocal Shopify discovery platform. We connect local shoppers with the best independent online brands in their city.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => onNavigate('')} className="hover:text-white">Discover Cities</button></li>
                <li><button onClick={() => onNavigate('onboarding')} className="hover:text-white">For Merchants</button></li>
                <li><button className="hover:text-white">Success Stories</button></li>
                <li><button className="hover:text-white">API for Stores</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => onNavigate('about')} className="hover:text-white">About Us</button></li>
                <li><button className="hover:text-white">Privacy Policy</button></li>
                <li><button className="hover:text-white">Terms of Service</button></li>
                <li><button className="hover:text-white">Contact</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              © 2024 MyTownStore Marketplace. All rights reserved. MyTownStore is not affiliated with Shopify Inc.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
