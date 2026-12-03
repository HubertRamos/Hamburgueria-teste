import React, { useEffect, useState } from 'react';
import { AppDownload } from './components/AppDownload';
import { Benefits } from './components/Benefits';
import { FeaturedMenu } from './components/FeaturedMenu';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoModal } from './components/InfoModal';
import { CartItem, OrderDrawer } from './components/OrderDrawer';
import { ProductModal } from './components/ProductModal';
import { PromoBanner } from './components/PromoBanner';
import { MenuItem } from './data/menuData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [isComboModalOpen, setIsComboModalOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<
    { type: 'app'; store: 'Google Play' | 'App Store' } | { type: 'contact' } | null
  >(null);

  useEffect(() => {
    const sectionIds = ['home', 'menu', 'promo', 'about', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const addItemToCart = (incoming: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === incoming.id);
      if (existing) {
        return prev.map((item) =>
          item.id === incoming.id
            ? { ...item, quantity: item.quantity + incoming.quantity }
            : item
        );
      }
      return [...prev, incoming];
    });
  };

  const handleQuickAdd = (item: MenuItem) => {
    addItemToCart({
      id: item.id,
      name: item.name,
      unitPrice: item.price,
      image: item.image,
      quantity: 1,
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF6EE] text-[#12212B]">
      <Header
        activeSection={activeSection}
        cartCount={cartCount}
        onOpenOrder={() => setIsOrderOpen(true)}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        <Hero
          onExploreMenu={() => navigateTo('menu')}
          onOrderNow={() => setIsOrderOpen(true)}
        />

        {/* Main Elevated Showcase Sheet matching the reference composition */}
        <div className="burgvoid-container">
          <div className="bg-[#FFFFFE] rounded-[24px] p-5 sm:p-8 shadow-[0_4px_16px_rgba(18,33,43,0.05)] space-y-8">
            <FeaturedMenu
              onSelectProduct={(item) => setSelectedProduct(item)}
              onQuickAdd={handleQuickAdd}
            />

            <PromoBanner onOrderCombo={() => setIsComboModalOpen(true)} />

            <Benefits />
          </div>
        </div>

        <AppDownload
          onSelectStore={(store) => setInfoModal({ type: 'app', store })}
        />
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenContact={() => setInfoModal({ type: 'contact' })}
        onOpenOrder={() => setIsOrderOpen(true)}
      />

      {(selectedProduct || isComboModalOpen) && (
        <ProductModal
          key={selectedProduct ? `product-${selectedProduct.id}` : 'product-combos'}
          item={selectedProduct}
          isComboSelectorOpen={isComboModalOpen}
          onClose={() => {
            setSelectedProduct(null);
            setIsComboModalOpen(false);
          }}
          onAddConfiguredItem={(configured) => {
            addItemToCart(configured);
            setIsOrderOpen(true);
          }}
        />
      )}

      <OrderDrawer
        isOpen={isOrderOpen}
        items={cart}
        onClose={() => setIsOrderOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onBrowseMenu={() => navigateTo('menu')}
      />

      {infoModal && (
        <InfoModal
          key={`info-${infoModal.type === 'app' ? infoModal.store : 'contact'}`}
          mode={infoModal}
          onClose={() => setInfoModal(null)}
        />
      )}
    </div>
  );
}
