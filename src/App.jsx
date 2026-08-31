import React, { useMemo } from 'react';
import { 
  Sparkles, 
  Filter, 
  ArrowUpDown, 
  ShoppingBag, 
  SearchX, 
  Leaf, 
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Header } from './components/Header';
import { BannerCarousel } from './components/BannerCarousel';
import { CategoryNav } from './components/CategoryNav';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { AddressModal } from './components/AddressModal';
import { OrdersHistoryModal } from './components/OrdersHistoryModal';
import { AuthModal } from './components/AuthModal';
import { LoginPage } from './pages/LoginPage';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';
import { PRODUCTS } from './data/products';
import { CATEGORIES } from './data/categories';
import { useCart } from './context/CartContext';

export function App() {
  const { 
    currentPage,
    selectedCategory, 
    searchQuery, 
    setSearchQuery,
    sortBy, 
    setSortBy, 
    filterOrganicOnly, 
    setFilterOrganicOnly,
    totalItemsCount,
    grandTotal,
    setIsCartOpen
  } = useCart();

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // Organic filter
      if (filterOrganicOnly && !product.isOrganic) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesCat = product.category.toLowerCase().includes(query);
        const matchesSub = product.subCategory?.toLowerCase().includes(query);
        const matchesDesc = product.description?.toLowerCase().includes(query);
        const matchesOrigin = product.origin?.toLowerCase().includes(query);
        if (!matchesName && !matchesCat && !matchesSub && !matchesDesc && !matchesOrigin) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      const priceA = a.options[0].price;
      const priceB = b.options[0].price;

      if (sortBy === 'price-asc') return priceA - priceB;
      if (sortBy === 'price-desc') return priceB - priceA;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'discount') {
        const discA = parseInt(a.options[0].discount) || 0;
        const discB = parseInt(b.options[0].discount) || 0;
        return discB - discA;
      }
      return 0; // recommended
    });
  }, [selectedCategory, searchQuery, sortBy, filterOrganicOnly]);

  const activeCategoryObj = CATEGORIES.find(c => c.id === selectedCategory) || CATEGORIES[0];

  if (currentPage === 'login') {
    return (
      <>
        <LoginPage />
        <Toast />
      </>
    );
  }

  return (
    <div className="app-container">
      {/* Top Navbar */}
      <Header />

      {/* Main Container */}
      <main className="main-content">
        {/* Promotional Hero Banners (hidden if actively searching) */}
        {!searchQuery && <BannerCarousel />}

        {/* Category Navigation Pills (Sticky) */}
        <CategoryNav />

        {/* Section Header & Filters */}
        <div id="catalog-section" className="section-header-bar">
          <div className="section-title-wrap">
            <h2 className="section-title">
              {searchQuery ? `Search Results for "${searchQuery}"` : activeCategoryObj.name}
            </h2>
            <span className="section-count-tag">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="filter-sort-controls">
            {/* Organic Only Toggle */}
            <button
              className={`filter-toggle-btn ${filterOrganicOnly ? 'active' : ''}`}
              onClick={() => setFilterOrganicOnly(!filterOrganicOnly)}
            >
              <Leaf size={14} />
              <span>Organic Only</span>
            </button>

            {/* Sort Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ArrowUpDown size={14} color="#64748b" />
              <select
                className="sort-select-box"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated (4.8+)</option>
                <option value="discount">Biggest Discounts</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-results-box">
            <SearchX className="empty-icon" />
            <h3 className="empty-title">No fresh items matched your search</h3>
            <p className="empty-desc">
              Try searching for "tomatoes", "milk", "spinach", "atta" or explore our fresh categories.
            </p>
            <button
              className="add-to-cart-btn"
              style={{ padding: '10px 24px', fontSize: '0.95rem' }}
              onClick={() => {
                setSearchQuery('');
                setFilterOrganicOnly(false);
              }}
            >
              Clear Search & Show All Items
            </button>
          </div>
        )}
      </main>

      {/* Floating Mobile Cart Bar (Sticky on mobile viewports) */}
      {totalItemsCount > 0 && (
        <div className="mobile-floating-cart" onClick={() => setIsCartOpen(true)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} />
            <div>
              <span style={{ fontSize: '0.8rem', opacity: 0.9, display: 'block' }}>
                {totalItemsCount} items
              </span>
              <span style={{ fontSize: '1rem', fontWeight: 800 }}>₹{grandTotal}</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 800, fontSize: '0.9rem' }}>
            <span>View Cart</span>
            <ArrowRight size={16} />
          </div>
        </div>
      )}

      {/* Modals & Drawers */}
      <AuthModal />
      <CartDrawer />
      <ProductDetailModal />
      <CheckoutModal />
      <OrderTrackingModal />
      <AddressModal />
      <OrdersHistoryModal />
      <Toast />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
