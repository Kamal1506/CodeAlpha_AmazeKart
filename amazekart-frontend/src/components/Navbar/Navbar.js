import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { MagnifyingGlassIcon, ShoppingCartIcon, HeartIcon, UserIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import { logout } from '../../redux/slices/authSlice';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { user } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const categories = [
    'Women Ethnic',
    'Western Wear',
    'Men Clothing',
    'Electronics',
    'Home',
    'Beauty',
  ];

  const toCategorySlug = (category) =>
    encodeURIComponent(String(category).toLowerCase().trim().replace(/\s+/g, '-'));

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 transition-colors duration-300">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary">AmazeKart</span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for products, brands and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:text-white"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-4 bg-primary text-white rounded-r-md hover:bg-opacity-90"
              >
                <MagnifyingGlassIcon className="h-5 w-5" />
              </button>
            </div>
          </form>

          {/* Navigation Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <ThemeToggle />
            
            <Link to="/wishlist" className="relative group">
              <HeartIcon className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-primary transition-colors" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative group">
              <ShoppingCartIcon className="h-6 w-6 text-gray-700 dark:text-gray-300 group-hover:text-primary transition-colors" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-1">
                  <UserIcon className="h-6 w-6 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{user.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                    Profile
                  </Link>
                  <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
                    Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-primary">
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 dark:text-gray-300"
          >
            {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>

        {/* Categories */}
        <div className="hidden md:flex items-center space-x-6 py-2 overflow-x-auto">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/category/${toCategorySlug(category)}`}
              className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary whitespace-nowrap"
            >
              {category}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} bg-white dark:bg-gray-900 border-t dark:border-gray-700`}>
        <div className="container-custom py-4 space-y-4">
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="flex">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-800 dark:text-white"
            />
            <button
              type="submit"
              className="px-4 bg-primary text-white rounded-r-md hover:bg-opacity-90"
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>
          </form>

          {/* Mobile Categories */}
          <div className="space-y-2">
            <p className="font-medium text-gray-900 dark:text-white">Categories</p>
            {categories.map((category) => (
              <Link
                key={category}
                to={`/category/${toCategorySlug(category)}`}
                className="block text-sm text-gray-700 dark:text-gray-300 hover:text-primary py-1"
                onClick={() => setIsOpen(false)}
              >
                {category}
              </Link>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="flex items-center justify-between pt-4 border-t dark:border-gray-700">
            <Link
              to="/wishlist"
              className="flex items-center space-x-2 text-gray-700 dark:text-gray-300"
              onClick={() => setIsOpen(false)}
            >
              <HeartIcon className="h-6 w-6" />
              <span>Wishlist ({wishlistItems.length})</span>
            </Link>
            <Link
              to="/cart"
              className="flex items-center space-x-2 text-gray-700 dark:text-gray-300"
              onClick={() => setIsOpen(false)}
            >
              <ShoppingCartIcon className="h-6 w-6" />
              <span>Cart ({cartItems.length})</span>
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile Auth */}
          {!user && (
            <Link
              to="/login"
              className="block btn-primary text-center"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
