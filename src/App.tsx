import React, { useState, useMemo } from 'react';
import { Filter } from 'lucide-react';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { FilterSidebar } from './components/FilterSidebar';
import { Cart } from './components/Cart';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistModal } from './components/WishlistModal';
import { Pagination } from './components/Pagination';
import { products, categories } from './data/products';
import { Product, CartItem, FilterState } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { MessageProvider } from './contexts/MessageContext';
import { ToastProvider } from './contexts/ToastContext';
import { ToastContainer } from './components/ToastContainer';
import { useToast } from './contexts/ToastContext';

const ITEMS_PER_PAGE = 15;

function AppContent() {
  const { addToast } = useToast();
  
  // State management
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>('cart', []);
  const [wishlist, setWishlist] = useLocalStorage<number[]>('wishlist', []);
  
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: [0, 500],
    searchQuery: '',
    sortBy: 'featured'
  });

  // Computed values
  const maxPrice = Math.max(...products.map(p => p.price));

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false;
      }
      
      // Price filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }
      
      // Search filter
      if (filters.searchQuery && !product.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) &&
          !product.description.toLowerCase().includes(filters.searchQuery.toLowerCase())) {
        return false;
      }
      
      return true;
    });

    // Sort products
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        // Keep original order for featured
        break;
    }

    return filtered;
  }, [filters]);

  // Get wishlist products
  const wishlistProducts = useMemo(() => {
    return products.filter(product => wishlist.includes(product.id));
  }, [wishlist]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, endIndex);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  // Handlers
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleAddToCart = (product: Product, quantity: number = 1, selectedColor?: string, selectedSize?: string) => {
    const existingItemIndex = cartItems.findIndex(
      item => item.product.id === product.id && 
               item.selectedColor === selectedColor && 
               item.selectedSize === selectedSize
    );

    if (existingItemIndex > -1) {
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += quantity;
      setCartItems(updatedItems);
    } else {
      setCartItems([...cartItems, { 
        product, 
        quantity, 
        selectedColor, 
        selectedSize 
      }]);
    }
    
    // Show success toast
    addToast({
      type: 'success',
      title: 'Added to Cart!',
      message: `${product.name} has been added to your cart.`,
      action: {
        label: 'View Cart',
        onClick: () => setIsCartOpen(true)
      }
    });
  };

  const handleUpdateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    
    setCartItems(cartItems.map(item => 
      item.product.id === productId 
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  const handleRemoveItem = (productId: number) => {
    setCartItems(cartItems.filter(item => item.product.id !== productId));
  };

  const handleWishlistToggle = (product: Product) => {
    const isAdding = !wishlist.includes(product.id);
    
    setWishlist(prev => 
      prev.includes(product.id)
        ? prev.filter(id => id !== product.id)
        : [...prev, product.id]
    );
    
    // Show toast notification
    addToast({
      type: isAdding ? 'success' : 'info',
      title: isAdding ? 'Added to Wishlist!' : 'Removed from Wishlist',
      message: `${product.name} has been ${isAdding ? 'added to' : 'removed from'} your wishlist.`,
      action: isAdding ? {
        label: 'View Wishlist',
        onClick: () => setIsWishlistOpen(true)
      } : undefined
    });
  };

  const handleRemoveFromWishlist = (product: Product) => {
    setWishlist(prev => prev.filter(id => id !== product.id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    setIsCheckoutOpen(false);
    
    // Show order success toast
    addToast({
      type: 'success',
      title: 'Order Placed Successfully!',
      message: 'Thank you for your purchase. You will receive a confirmation email shortly.',
      duration: 6000
    });
  };

  const handleSearchChange = (query: string) => {
    setFilters(prev => ({ ...prev, searchQuery: query }));
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <MessageProvider>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
              <Header
                cartItems={cartItems}
                searchQuery={filters.searchQuery}
                onSearchChange={handleSearchChange}
                onCartClick={() => setIsCartOpen(true)}
                onWishlistClick={() => setIsWishlistOpen(true)}
                wishlistCount={wishlist.length}
              />

            <div className="container mx-auto px-4 py-6 sm:py-8">
              <div className="flex gap-6 lg:gap-8">
                {/* Filter Sidebar */}
                <div className="hidden lg:block w-64 flex-shrink-0">
                  <FilterSidebar
                    filters={filters}
                    onFiltersChange={setFilters}
                    categories={categories}
                    maxPrice={maxPrice}
                    isOpen={isFilterOpen}
                    onToggle={() => setIsFilterOpen(!isFilterOpen)}
                  />
                </div>

                {/* Main Content */}
                <div className="flex-1">
                  {/* Mobile filter button */}
                  <div className="flex items-center justify-between mb-4 sm:mb-6 lg:hidden">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                      Products ({filteredProducts.length})
                    </h2>
                    <button
                      onClick={() => setIsFilterOpen(true)}
                      className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 text-sm sm:text-base"
                    >
                      <Filter className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-300">Filters</span>
                    </button>
                  </div>

                  {/* Desktop header */}
                  <div className="hidden lg:flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Products ({filteredProducts.length})
                    </h2>
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-600 dark:text-gray-400">
                        Page {currentPage} of {totalPages}
                      </span>
                    </div>
                  </div>

                  {/* Products Grid */}
                  {currentProducts.length === 0 ? (
                    <div className="text-center py-8 sm:py-12">
                      <div className="text-gray-400 dark:text-gray-500 mb-4">
                        <svg className="mx-auto h-12 w-12 sm:h-16 sm:w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No products found</h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">Try adjusting your filters or search terms</p>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                        {currentProducts.map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={handleAddToCart}
                            onProductClick={handleProductClick}
                            onWishlistToggle={handleWishlistToggle}
                            isInWishlist={wishlist.includes(product.id)}
                          />
                        ))}
                      </div>

                      {/* Pagination */}
                      <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                        totalItems={filteredProducts.length}
                        itemsPerPage={ITEMS_PER_PAGE}
                      />
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Filter Sidebar */}
            <div className="lg:hidden">
              <FilterSidebar
                filters={filters}
                onFiltersChange={setFilters}
                categories={categories}
                maxPrice={maxPrice}
                isOpen={isFilterOpen}
                onToggle={() => setIsFilterOpen(!isFilterOpen)}
              />
            </div>

            {/* Product Modal */}
            <ProductModal
              product={selectedProduct}
              isOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              onAddToCart={handleAddToCart}
              onWishlistToggle={handleWishlistToggle}
              isInWishlist={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
            />

            {/* Wishlist Modal */}
            <WishlistModal
              isOpen={isWishlistOpen}
              onClose={() => setIsWishlistOpen(false)}
              wishlistItems={wishlistProducts}
              onRemoveFromWishlist={handleRemoveFromWishlist}
              onAddToCart={handleAddToCart}
              onProductClick={handleProductClick}
            />

            {/* Shopping Cart */}
            <Cart
              isOpen={isCartOpen}
              onClose={() => setIsCartOpen(false)}
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onCheckout={handleCheckout}
            />

              {/* Checkout Modal */}
              <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
                cartItems={cartItems}
                onOrderComplete={handleOrderComplete}
              />
              
            </div>
          </MessageProvider>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

function App() {
  return (
    <ToastProvider>
      <ThemeProvider>
        <AuthProvider>
          <MessageProvider>
            <AppContent />
            <ToastContainer />
          </MessageProvider>
        </AuthProvider>
      </ThemeProvider>
    </ToastProvider>
  );
}

export default App;