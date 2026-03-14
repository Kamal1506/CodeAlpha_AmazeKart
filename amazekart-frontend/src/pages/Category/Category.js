import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { fetchProductsByCategory } from '../../redux/slices/productSlice';

const fromSlug = (value) => {
  const raw = decodeURIComponent(value || '');
  return raw.replace(/-/g, ' ').trim();
};

const titleCase = (value) =>
  String(value || '')
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

const Category = () => {
  const { category: categoryParam } = useParams();
  const dispatch = useDispatch();

  const { items: products, isLoading, error } = useSelector((state) => state.products);

  const categoryQuery = fromSlug(categoryParam);
  const categoryTitle = titleCase(categoryQuery);

  useEffect(() => {
    dispatch(fetchProductsByCategory({ category: categoryQuery, page: 0, size: 20 }));
  }, [dispatch, categoryQuery]);

  return (
    <div className="container-custom py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title mb-0">{categoryTitle}</h1>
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
            No products found for this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default Category;
