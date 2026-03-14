import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { fetchWishlist } from '../../redux/slices/wishlistSlice';

const Wishlist = () => {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);
  const { items, isLoading } = useSelector((state) => state.wishlist);

  useEffect(() => {
    if (token) {
      dispatch(fetchWishlist());
    }
  }, [dispatch, token]);

  if (!user) {
    return (
      <div className="container-custom py-10">
        <h1 className="section-title">Wishlist</h1>
        <p className="text-gray-700 dark:text-gray-300">
          Please <Link to="/login" className="text-primary font-medium">login</Link> to view your wishlist.
        </p>
      </div>
    );
  }

  return (
    <div className="container-custom py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title mb-0">Wishlist</h1>
        <span className="text-sm text-gray-600 dark:text-gray-400">{items.length} items</span>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="h-80 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">Your wishlist is empty.</p>
          <Link to="/" className="inline-block mt-4 btn-primary">Browse products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <ProductCard key={product._id || product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
