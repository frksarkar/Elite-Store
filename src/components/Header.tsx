import React, { useState } from 'react';
import { ShoppingCart, Search, User, Heart, Menu, X, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useMessages } from '../contexts/MessageContext';
import { AuthModal } from './AuthModal';
import { ProfileModal } from './ProfileModal';
import { MessageCenter } from './MessageCenter';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  cartItems: CartItem[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCartClick: () => void;
  onWishlistClick: () => void;
  wishlistCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  cartItems,
  searchQuery,
  onSearchChange,
  onCartClick,
  onWishlistClick,
  wishlistCount
}) => {
  const { user, isAuthenticated } = useAuth();
  const { unreadCount } = useMessages();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isMessageCenterOpen, setIsMessageCenterOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleUserClick = () => {
    if (isAuthenticated) {
      setIsProfileModalOpen(true);
    } else {
      setIsAuthModalOpen(true);
    }
    setIsMobileMenuOpen(false);
  };

  const handleWishlistClick = () => {
    onWishlistClick();
    setIsMobileMenuOpen(false);
  };

  const handleMessageClick = () => {
    if (isAuthenticated) {
      setIsMessageCenterOpen(true);
    } else {
      setIsAuthModalOpen(true);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="bg-white dark:bg-gray-900 shadow-lg sticky top-0 z-50 transition-colors duration-200">
        <div className="container mx-auto px-4">
          {/* Main header */}
          <div className="flex items-center justify-between py-3 md:py-4">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">E</span>
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">EliteStore</h1>
            </div>

            {/* Desktop search bar */}
            <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                />
              </div>
            </div>

            {/* Desktop actions */}
            <div className="hidden md:flex items-center space-x-2 lg:space-x-4">
              <ThemeToggle />
              
              <button 
                onClick={handleMessageClick}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200 relative group"
                title="Messages"
              >
                <MessageCircle className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600 dark:text-gray-400" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[10px] lg:text-xs">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </button>
              
              <button 
                onClick={onWishlistClick}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200 relative group"
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 lg:w-6 lg:h-6 transition-colors duration-200 ${
                  wishlistCount > 0 
                    ? 'text-red-500 fill-red-500' 
                    : 'text-gray-600 dark:text-gray-400 group-hover:text-red-500'
                }`} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[10px] lg:text-xs">
                    {wishlistCount}
                  </span>
                )}
              </button>
              
              <button 
                onClick={handleUserClick}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200 flex items-center space-x-2"
              >
                {isAuthenticated ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 lg:w-8 lg:h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-xs lg:text-sm">
                        {user?.firstName.charAt(0)}{user?.lastName.charAt(0)}
                      </span>
                    </div>
                    <span className="hidden lg:block text-sm font-medium text-gray-700 dark:text-gray-300">
                      {user?.firstName}
                    </span>
                  </div>
                ) : (
                  <>
                    <User className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600 dark:text-gray-400" />
                    <span className="hidden lg:block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Sign In
                    </span>
                  </>
                )}
              </button>
              
              <button
                onClick={onCartClick}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200 relative group"
              >
                <ShoppingCart className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600 dark:text-gray-400" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[10px] lg:text-xs">
                    {totalItems}
                  </span>
                )}
                
                {/* Cart preview - only on desktop */}
                {totalItems > 0 && (
                  <div className="absolute right-0 top-full mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl border dark:border-gray-600 p-4 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 hidden lg:block">
                    <div className="space-y-2">
                      {cartItems.slice(0, 3).map((item, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <img src={item.product.image} alt={item.product.name} className="w-8 h-8 object-cover rounded" />
                          <span className="flex-1 truncate text-gray-900 dark:text-white">{item.product.name}</span>
                          <span className="text-gray-600 dark:text-gray-400">×{item.quantity}</span>
                        </div>
                      ))}
                      {cartItems.length > 3 && (
                        <div className="text-sm text-gray-500 dark:text-gray-400 text-center">
                          +{cartItems.length - 3} more items
                        </div>
                      )}
                      <div className="border-t dark:border-gray-600 pt-2 text-sm font-semibold text-gray-900 dark:text-white">
                        Total: ${totalAmount.toFixed(2)}
                      </div>
                    </div>
                  </div>
                )}
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              ) : (
                <Menu className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>

          {/* Mobile search */}
          <div className="lg:hidden pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              />
            </div>
          </div>

          {/* Mobile menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 dark:border-gray-700 py-4">
              <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300 font-medium">Theme</span>
                  <ThemeToggle />
                </div>
                
                <button 
                  onClick={handleMessageClick}
                  className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-300">Messages</span>
                  </div>
                  {unreadCount > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </button>
                
                <button 
                  onClick={handleWishlistClick}
                  className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <Heart className={`w-5 h-5 transition-colors duration-200 ${
                      wishlistCount > 0 
                        ? 'text-red-500 fill-red-500' 
                        : 'text-gray-600 dark:text-gray-400'
                    }`} />
                    <span className="text-gray-700 dark:text-gray-300">Wishlist</span>
                  </div>
                  {wishlistCount > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </button>
                
                <button 
                  onClick={handleUserClick}
                  className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                >
                  <div className="flex items-center space-x-3">
                    {isAuthenticated ? (
                      <>
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-xs">
                            {user?.firstName.charAt(0)}{user?.lastName.charAt(0)}
                          </span>
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">{user?.firstName}</span>
                      </>
                    ) : (
                      <>
                        <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        <span className="text-gray-700 dark:text-gray-300">Sign In</span>
                      </>
                    )}
                  </div>
                </button>
                
                <button
                  onClick={() => {
                    onCartClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <ShoppingCart className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-300">Cart</span>
                  </div>
                  {totalItems > 0 && (
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">${totalAmount.toFixed(2)}</span>
                      <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {totalItems}
                      </span>
                    </div>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />

      <MessageCenter
        isOpen={isMessageCenterOpen}
        onClose={() => setIsMessageCenterOpen(false)}
      />
    </>
  );
};