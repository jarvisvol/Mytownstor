
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { SearchResults } from './pages/SearchResults';
import { MerchantOnboarding } from './pages/MerchantOnboarding';
import { About } from './pages/About';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.hash);
  
  // Parse hash to get params
  // e.g., #search?city=New%20York&category=Fashion
  const getSearchParams = () => {
    const hash = currentPath.substring(1);
    const [path, query] = hash.split('?');
    const params = new URLSearchParams(query || '');
    return {
      path: path || 'home',
      city: params.get('city') || '',
      category: params.get('category') || ''
    };
  };

  const { path, city, category } = getSearchParams();

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: string, params?: { city?: string; category?: string }) => {
    if (!page) {
      window.location.hash = '';
      return;
    }
    
    let hash = `#${page}`;
    if (params) {
      const q = new URLSearchParams();
      if (params.city) q.set('city', params.city);
      if (params.category) q.set('category', params.category);
      const queryStr = q.toString();
      if (queryStr) hash += `?${queryStr}`;
    }
    window.location.hash = hash;
  };

  const renderPage = () => {
    switch (path) {
      case 'search':
        return (
          <SearchResults 
            city={city} 
            category={category} 
            onFilterChange={(newCity, newCat) => navigateTo('search', { city: newCity, category: newCat })}
          />
        );
      case 'onboarding':
        return <MerchantOnboarding />;
      case 'about':
        return <About />;
      case 'home':
      default:
        return (
          <Home 
            onSearch={(city, category) => navigateTo('search', { city, category })} 
            onNavigate={(page) => navigateTo(page)}
          />
        );
    }
  };

  return (
    <Layout onNavigate={navigateTo}>
      {renderPage()}
    </Layout>
  );
};

export default App;
