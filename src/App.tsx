import { useEffect, useMemo, useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { PRODUCTS } from './data/catalog';
import {
  CartItem,
  CategorySlug,
  OrderRecord,
  PolicyKey,
  Product,
  ProductVariant,
  ViewId,
} from './types';
import { buildWhatsAppUrl, formatTaka } from './utils/whatsapp';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { ProductDetailView } from './components/ProductDetailView';
import { CartDrawer } from './components/CartDrawer';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { CustomOrderView } from './components/CustomOrderView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { WishlistAccountView } from './components/WishlistAccountView';
import { SearchModal } from './components/SearchModal';
import { PolicyModal } from './components/PolicyModal';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewId>('home');
  const [activeShopCategory, setActiveShopCategory] = useState<CategorySlug>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);

  const [cart, setCart] = useState<CartItem[]>([
    {
      key: `${PRODUCTS[0].id}:${PRODUCTS[0].variants[1].id}`,
      productId: PRODUCTS[0].id,
      productName: PRODUCTS[0].name,
      image: PRODUCTS[0].image,
      variantId: PRODUCTS[0].variants[1].id,
      variantLabel: PRODUCTS[0].variants[1].label,
      unitPrice: PRODUCTS[0].variants[1].price,
      quantity: 1,
    },
  ]);

  const [wishlist, setWishlist] = useState<string[]>(['sb-brownies', 'sb-truffles']);
  const [orderNote, setOrderNote] = useState('');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedProduct.id]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const handleNavigate = (view: ViewId, category?: CategorySlug) => {
    if (category) {
      setActiveShopCategory(category);
    } else if (view === 'shop' && currentView !== 'shop') {
      setActiveShopCategory('all');
    }
    setCurrentView(view);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product');
  };

  const handleAddToCart = (
    product: Product,
    variantArg?: ProductVariant,
    quantityArg = 1,
    giftNote?: string
  ) => {
    const variant = variantArg || product.variants[0];
    const key = `${product.id}:${variant.id}${giftNote ? `:${giftNote}` : ''}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantityArg }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          productName: product.name,
          image: product.image,
          variantId: variant.id,
          variantLabel: variant.label,
          unitPrice: variant.price,
          quantity: quantityArg,
          giftNote,
        },
      ];
    });

    showToast(`Added ${product.name} (${formatTaka(variant.price)}) to bag`);
  };

  const handleUpdateCartQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (productId: string) => {
    const exists = wishlist.includes(productId);
    setWishlist((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      showToast(
        exists
          ? `Removed ${product.name} from wishlist`
          : `Saved ${product.name} to wishlist`
      );
    }
  };

  const handleOrderComplete = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setOrderNote('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5EF] text-[#3B2314]">
      <Header
        currentView={currentView}
        activeShopCategory={activeShopCategory}
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        wishlistCount={wishlist.length}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCartDrawer={() => setIsCartDrawerOpen(true)}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(p) => handleAddToCart(p)}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'shop' && (
          <ShopView
            selectedCategory={activeShopCategory}
            wishlist={wishlist}
            onCategoryChange={setActiveShopCategory}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(p) => handleAddToCart(p)}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'product' && (
          <ProductDetailView
            product={selectedProduct}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'cart' && (
          <CartView
            items={cart}
            subtotal={cartSubtotal}
            orderNote={orderNote}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onOrderNoteChange={setOrderNote}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            items={cart}
            subtotal={cartSubtotal}
            orderNote={orderNote}
            onOrderComplete={handleOrderComplete}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'custom-orders' && <CustomOrderView />}

        {currentView === 'about' && <AboutView onNavigate={handleNavigate} />}

        {currentView === 'contact' && <ContactView />}

        {currentView === 'account' && (
          <WishlistAccountView
            wishlist={wishlist}
            orders={orders}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(p) => handleAddToCart(p)}
            onSelectProduct={handleSelectProduct}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
      />

      {/* Floating WhatsApp Concierge */}
      <a
        href={buildWhatsAppUrl(
          'Hello Sweet Bliss! I would like to order homemade desserts in Dhaka.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order via WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#1DA851] hover:opacity-95 text-white px-4 sm:px-5 py-3 rounded-full text-xs sm:text-sm font-semibold shadow-warm-lg transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">Order via WhatsApp</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>

      {/* Cart Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#3B2314] text-white px-5 py-3 rounded-full shadow-warm-lg flex items-center gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap"
        >
          <Check className="w-4 h-4 text-[#D8A47F]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <CartDrawer
        isOpen={isCartDrawerOpen}
        items={cart}
        subtotal={cartSubtotal}
        orderNote={orderNote}
        onClose={() => setIsCartDrawerOpen(false)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onOrderNoteChange={setOrderNote}
        onNavigate={(view) => handleNavigate(view)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      <PolicyModal
        policyKey={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
