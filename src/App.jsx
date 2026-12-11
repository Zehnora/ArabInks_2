import { useEffect, useState } from 'react';
import { CartDrawer } from './components/layout/CartDrawer.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Header } from './components/layout/Header.jsx';
import { ManagedPrintModal } from './components/layout/ManagedPrintModal.jsx';
import { UtilitySidebar } from './components/layout/UtilitySidebar.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { CurrencyProvider } from './context/CurrencyContext.jsx';
import { LocaleProvider } from './context/LocaleContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { CatalogPage } from './pages/CatalogPage.jsx';
import { CheckoutPage } from './pages/CheckoutPage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ProductDetailPage } from './pages/ProductDetailPage.jsx';
import { parseHashRoute } from './utils/router.js';

function AppShell() {
  const [route, setRoute] = useState(() => parseHashRoute());
  const [utilityOpen, setUtilityOpen] = useState(false);
  const [mpsModalOpen, setMpsModalOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="flex min-h-svh flex-col bg-canvas text-ink">
      <Header
        currentRoute={route}
        onOpenUtilitySidebar={() => setUtilityOpen(true)}
        onOpenMpsModal={() => setMpsModalOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {route.view === 'home' ? (
          <HomePage onOpenMpsModal={() => setMpsModalOpen(true)} />
        ) : null}
        {route.view === 'catalog' ? <CatalogPage query={route.query} /> : null}
        {route.view === 'product' ? (
          <ProductDetailPage key={route.slug} slug={route.slug} />
        ) : null}
        {route.view === 'checkout' ? <CheckoutPage /> : null}
      </main>

      <Footer onOpenMpsModal={() => setMpsModalOpen(true)} />

      <CartDrawer />
      <UtilitySidebar
        open={utilityOpen}
        onClose={() => setUtilityOpen(false)}
        onOpenMpsModal={() => setMpsModalOpen(true)}
      />
      <ManagedPrintModal
        open={mpsModalOpen}
        onClose={() => setMpsModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <CurrencyProvider>
          <CartProvider>
            <AppShell />
          </CartProvider>
        </CurrencyProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
