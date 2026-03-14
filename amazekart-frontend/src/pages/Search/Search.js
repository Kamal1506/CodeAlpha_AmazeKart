import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { searchProducts } from '../../redux/slices/productSlice';

const useQuery = () => new URLSearchParams(useLocation().search);

const Search = () => {
  const dispatch = useDispatch();
  const query = useQuery();
  const q = query.get('q') || '';

  const { items: products, isLoading, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (q.trim()) {
      dispatch(searchProducts(q.trim()));
    }
  }, [dispatch, q]);

  return (
    <div className="container-custom py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title mb-0">Search</h1>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {q ? `Results for "${q}"` : 'Type something to search'}
        </span>
      </div>

      {error && (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="h-80 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
          ))
        ) : products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product._id || product.id} product={product} />
          ))
        ) : (
          <p className="col-span-full text-sm text-gray-600 dark:text-gray-400">
            {q ? 'No products match your search.' : 'No query provided.'}
          </p>
        )}
      </div>
    </div>
  );
};

export default Search;
