import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { fetchProductById, clearCurrentProduct } from '../../redux/slices/productSlice';
import { addToCart } from '../../redux/slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '../../redux/slices/wishlistSlice';

const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { currentProduct: product, isLoading, error } = useSelector((state) => state.products);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isInWishlist = wishlistItems.some((item) => (item._id || item.id) === id);

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id]);

  if (isLoading) {
    return (
      <div className="container-custom py-10">
        <div className="h-96 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom py-10">
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container-custom py-10">
        <p className="text-gray-700 dark:text-gray-300">Product not found.</p>
        <Link to="/" className="inline-block mt-4 btn-primary">Back to Home</Link>
      </div>
    );
  }

  const image0 = product.images?.[0];
  const discount = product.discount || Math.round(((product.price - product.finalPrice) / product.price) * 100);

  return (
    <div className="container-custom py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
          {image0 ? (
            <img src={image0} alt={product.title} className="w-full h-full object-cover" />
          ) : (
            <div className="h-96 flex items-center justify-center text-gray-500">No image</div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{product.title}</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{product.brand || product.seller || 'AmazeKart'}</p>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">₹{Math.round(product.finalPrice || product.price)}</span>
            {discount > 0 && (
              <>
                <span className="text-sm text-gray-500 line-through">₹{Math.round(product.price)}</span>
                <span className="text-sm text-green-600 font-medium">{discount}% off</span>
              </>
            )}
          </div>

          <p className="text-gray-700 dark:text-gray-300 mb-6">{product.description}</p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              className="btn-primary"
              onClick={() => dispatch(addToCart({ productId: product.id || product._id, quantity: 1 }))}
            >
              Add to Cart
            </button>
            <button
              className="btn-outline"
              onClick={() =>
                isInWishlist
                  ? dispatch(removeFromWishlist(product.id || product._id))
                  : dispatch(addToWishlist(product.id || product._id))
              }
            >
              {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
