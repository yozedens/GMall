import React from 'react';
import { html } from 'htm/react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './store/CartContext.js';
import BottomNav from './components/BottomNav.js';
import Home from './pages/Home.js';
import SearchPage from './pages/Search.js';
import ProductDetail from './pages/ProductDetail.js';
import Cart from './pages/Cart.js';
import Profile from './pages/Profile.js';

// Component to handle scrolling to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AppContent = () => {
  const location = useLocation();
  // Hide bottom nav on product detail page to give more screen space
  const showBottomNav = !location.pathname.includes('/product/');

  return html`
    <${React.Fragment}>
      <${ScrollToTop} />
      <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl overflow-hidden relative">
        <${Routes}>
          <${Route} path="/" element=${html`<${Home} />`} />
          <${Route} path="/search" element=${html`<${SearchPage} />`} />
          <${Route} path="/product/:id" element=${html`<${ProductDetail} />`} />
          <${Route} path="/cart" element=${html`<${Cart} />`} />
          <${Route} path="/profile" element=${html`<${Profile} />`} />
        <//>
        ${showBottomNav && html`<${BottomNav} />`}
      </div>
    <//>
  `;
};

const App = () => {
  return html`
    <${CartProvider}>
      <${Router}>
        <${AppContent} />
      <//>
    <//>
  `;
};

export default App;