import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import { addToWishlist, removeFromWishlist } from '../../redux/slices/wishlistSlice';
import { addToCart } from '../../redux/slices/cartSlice';
import productPlaceholder from '../../assets/images/product-placeholder.svg';

const KNOWN_PLACEHOLDER_IMAGES = [
  // This URL is used in the bundled dataset and can make every product look identical.
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff'
];

const categoryImagePools = {
  'Women Ethnic': [
    'https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/9963299/pexels-photo-9963299.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/8966431/pexels-photo-8966431.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/6311431/pexels-photo-6311431.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/10816848/pexels-photo-10816848.jpeg?auto=compress&cs=tinysrgb&w=600'
  ],
  'Western Wear': [
    'https://images.pexels.com/photos/1755385/pexels-photo-1755385.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1485031/pexels-photo-1485031.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1381555/pexels-photo-1381555.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1103828/pexels-photo-1103828.jpeg?auto=compress&cs=tinysrgb&w=600'
  ],
  'Men Clothing': [
    'https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/937481/pexels-photo-937481.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/716411/pexels-photo-716411.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg?auto=compress&cs=tinysrgb&w=600'
  ],
  Electronics: [
    'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2588757/pexels-photo-2588757.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/513799/pexels-photo-513799.jpeg?auto=compress&cs=tinysrgb&w=600'
  ],
  Home: [
    'https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1579739/pexels-photo-1579739.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/6585591/pexels-photo-6585591.jpeg?auto=compress&cs=tinysrgb&w=600'
  ],
  Beauty: [
    'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3738345/pexels-photo-3738345.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/6634429/pexels-photo-6634429.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/6629862/pexels-photo-6629862.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3762455/pexels-photo-3762455.jpeg?auto=compress&cs=tinysrgb&w=600'
  ],
  Jewellery: [
    'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600',
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600'
  ],
  'Kids Fashion': [
    'https://images.pexels.com/photos/1620760/pexels-photo-1620760.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600'
  ],
  Footwear: [
    'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
  ],
  Accessories: [
    'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600'
  ],
  Other: [
    'https://picsum.photos/seed/amazekart-1/600/800',
    'https://picsum.photos/seed/amazekart-2/600/800',
    'https://picsum.photos/seed/amazekart-3/600/800'
  ]
};

const normalizeCategoryKey = (category) => {
  if (!category) return 'Other';
  const value = String(category).toLowerCase();

  if (value.includes('women') && value.includes('ethnic')) return 'Women Ethnic';
  if (value.includes('western')) return 'Western Wear';
  if (value.includes('men')) return 'Men Clothing';
  if (value.includes('electronic')) return 'Electronics';
  if (value.includes('home') || value.includes('kitchen')) return 'Home';
  if (value.includes('beauty') || value.includes('personal')) return 'Beauty';
  if (value.includes('jewel')) return 'Jewellery';
  if (value.includes('kid')) return 'Kids Fashion';
  if (value.includes('foot')) return 'Footwear';
  if (value.includes('accessor')) return 'Accessories';

  return categoryImagePools[category] ? category : 'Other';
};

const hashString = (value) => {
  const str = String(value || '');
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
};

const ProductCard = ({ product }) => {
  const [imgError, setImgError] = useState(false);
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const productId = product.id || product._id;
  const isInWishlist = wishlistItems.some((item) => {
    if (typeof item === 'string') return item === productId;
    return (item.productId || item.id || item._id) === productId;
  });

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id || product._id));
    } else {
      dispatch(addToWishlist(product.id || product._id));
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ productId: product.id || product._id, quantity: 1 }));
  };

  // Get the best available image
  const getProductImage = () => {
    if (imgError) return productPlaceholder;
    
    // Try to get image from product
    const image0 = product?.images?.[0];
    if (image0) {
      // If it's an unsplash generator URL, replace it immediately
      if (image0.includes('source.unsplash.com')) {
        // fall through to pool selection
      } else if (KNOWN_PLACEHOLDER_IMAGES.some((u) => image0.includes(u))) {
        // fall through to pool selection (prevents "same shoe everywhere")
      } else {
        return image0;
      }
    }
    
    const poolKey = normalizeCategoryKey(product?.category);
    const pool = categoryImagePools[poolKey] || categoryImagePools.Other;
    const seed = product?.id || product?._id || product?.title || poolKey;
    const idx = hashString(seed) % pool.length;
    return pool[idx];
  };

  const handleImageError = () => {
    setImgError(true);
  };

  const discountPercentage = product.discount || Math.round(((product.price - product.finalPrice) / product.price) * 100);

  return (
    <div className="product-card group">
      <Link to={`/product/${product.id || product._id}`}>
        <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-700">
          <img
            src={getProductImage()}
            alt={product.title}
            onError={handleImageError}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {discountPercentage > 0 && (
            <span className="absolute top-2 left-2 bg-primary text-white px-2 py-1 text-xs font-bold rounded z-10">
              {discountPercentage}% OFF
            </span>
          )}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-2 right-2 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:scale-110 transition-transform z-10"
            aria-label="Add to wishlist"
          >
            {isInWishlist ? (
              <HeartSolid className="h-5 w-5 text-primary" />
            ) : (
              <HeartOutline className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            )}
          </button>
        </div>
        <div className="p-4">
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">{product.brand || product.seller || 'AmazeKart'}</h3>
          <h2 className="font-medium text-gray-900 dark:text-white mb-2 line-clamp-2">{product.title}</h2>
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white">₹{Math.round(product.finalPrice || product.price)}</span>
            {discountPercentage > 0 && (
              <>
                <span className="text-sm text-gray-500 line-through">₹{Math.round(product.price)}</span>
                <span className="text-xs text-green-600 font-medium">{discountPercentage}% off</span>
              </>
            )}
          </div>
          <div className="flex items-center space-x-1 mb-3">
            <div className="flex items-center">
              <span className="text-sm font-medium text-gray-900 dark:text-white">{product.rating || '4.0'}</span>
              <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <span className="text-xs text-gray-500">({product.totalRatings || Math.floor(Math.random() * 500) + 50})</span>
          </div>
          <button
            onClick={handleAddToCart}
            className="w-full btn-primary text-sm"
          >
            Add to Cart
          </button>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
