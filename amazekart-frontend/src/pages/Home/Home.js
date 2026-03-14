import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { fetchTrendingProducts, fetchProducts } from '../../redux/slices/productSlice';
import heroBannerFallback from '../../assets/images/hero-banner.svg';

const Home = () => {
  const dispatch = useDispatch();
  const { trendingProducts, items: products, isLoading, error } = useSelector((state) => state.products);
  const [heroSrc, setHeroSrc] = useState(
    'https://images.unsplash.com/photo-1607083206868-6c07e6f53d3c?w=1200'
  );

  useEffect(() => {
    dispatch(fetchTrendingProducts());
    dispatch(fetchProducts({ page: 0, size: 20 }));
  }, [dispatch]);

  const categories = [
    { name: 'Women Ethnic', slug: 'women-ethnic', image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500', color: 'bg-pink-100' },
    { name: 'Western Wear', slug: 'western-wear', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500', color: 'bg-blue-100' },
    { name: 'Men Clothing', slug: 'men-clothing', image: 'https://images.unsplash.com/photo-1617137968427-85924d800a71?w=500', color: 'bg-green-100' },
    { name: 'Electronics', slug: 'electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500', color: 'bg-purple-100' },
    { name: 'Home', slug: 'home', image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500', color: 'bg-yellow-100' },
    { name: 'Beauty', slug: 'beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500', color: 'bg-red-100' },
  ];

  const flashDeals = products.slice(0, 8);

  return (
    <div className="container-custom py-8">
      {error && (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      )}
      {/* Hero Banner */}
      <div className="relative h-96 rounded-xl overflow-hidden mb-12">
        <img
          src={heroSrc}
          alt="Hero Banner"
          className="w-full h-full object-cover"
          onError={() => setHeroSrc(heroBannerFallback)}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
          <div className="text-white ml-12">
            <h1 className="text-5xl font-bold mb-4">Welcome to AmazeKart</h1>
            <p className="text-xl mb-6">Discover the latest trends at amazing prices</p>
            <button className="btn-primary text-lg">Shop Now</button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="mb-12">
        <h2 className="section-title">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/category/${category.slug}`}
              className={`${category.color} dark:bg-gray-800 rounded-lg p-4 text-center cursor-pointer hover:shadow-lg transition-shadow`}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-24 h-24 rounded-full mx-auto mb-3 object-cover"
              />
              <h3 className="font-medium text-gray-900 dark:text-white">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Deals */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title">Flash Deals</h2>
          <span className="text-primary font-medium">Ends in: 23:59:59</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"
              />
            ))
          ) : flashDeals.length > 0 ? (
            flashDeals.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-sm text-gray-600 dark:text-gray-400">
              No products available yet.
            </p>
          )}
        </div>
      </section>

      {/* Trending Products */}
      <section className="mb-12">
        <h2 className="section-title">Trending Now</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"
              />
            ))
          ) : trendingProducts.length > 0 ? (
            trendingProducts.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-sm text-gray-600 dark:text-gray-400">
              No trending products yet.
            </p>
          )}
        </div>
      </section>

      {/* Recommended Products */}
      <section className="mb-12">
        <h2 className="section-title">Recommended for You</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"
              />
            ))
          ) : products.slice(8, 16).length > 0 ? (
            products.slice(8, 16).map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-sm text-gray-600 dark:text-gray-400">
              No recommendations yet.
            </p>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 py-8 border-t dark:border-gray-800">
        <div className="text-center">
          <div className="text-primary text-3xl mb-2">🚚</div>
          <h3 className="font-semibold mb-1 dark:text-white">Free Shipping</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">On orders above ₹499</p>
        </div>
        <div className="text-center">
          <div className="text-primary text-3xl mb-2">💰</div>
          <h3 className="font-semibold mb-1 dark:text-white">Best Prices</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Guaranteed low prices</p>
        </div>
        <div className="text-center">
          <div className="text-primary text-3xl mb-2">↩️</div>
          <h3 className="font-semibold mb-1 dark:text-white">Easy Returns</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">7-day return policy</p>
        </div>
        <div className="text-center">
          <div className="text-primary text-3xl mb-2">🔒</div>
          <h3 className="font-semibold mb-1 dark:text-white">Secure Payments</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">100% secure transactions</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
