import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { fetchCart, updateCartItem, removeFromCart, clearCart } from '../../redux/slices/cartSlice';
import api from '../../services/api';

const Cart = () => {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);
  const { items, totalPrice, isLoading } = useSelector((state) => state.cart);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const [shipping, setShipping] = useState({
    name: user?.name || '',
    phone: '',
    pincode: '',
    locality: '',
    address: '',
    city: '',
    state: '',
    landmark: '',
    addressType: 'HOME',
  });

  const canCheckout = useMemo(() => items.length > 0 && Boolean(token), [items.length, token]);

  useEffect(() => {
    if (token) {
      dispatch(fetchCart());
    }
  }, [dispatch, token]);

  if (!user) {
    return (
      <div className="container-custom py-10">
        <h1 className="section-title">Cart</h1>
        <p className="text-gray-700 dark:text-gray-300">
          Please <Link to="/login" className="text-primary font-medium">login</Link> to view your cart.
        </p>
      </div>
    );
  }

  const handleQtyChange = (productId, quantity) => {
    const next = Math.max(1, Number(quantity) || 1);
    dispatch(updateCartItem({ productId, quantity: next }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!canCheckout) return;
    if (!shipping.name || !shipping.phone || !shipping.pincode || !shipping.address || !shipping.city || !shipping.state) {
      toast.error('Please fill all required delivery details');
      return;
    }

    setIsPlacingOrder(true);
    try {
      const shippingAddress = {
        id: `addr_${Date.now()}`,
        name: shipping.name,
        phone: shipping.phone,
        pincode: shipping.pincode,
        locality: shipping.locality,
        address: shipping.address,
        city: shipping.city,
        state: shipping.state,
        landmark: shipping.landmark,
        addressType: shipping.addressType,
        isDefault: true,
      };

      await api.post('/orders/checkout', {
        paymentMethod: 'COD',
        shippingAddress,
      });

      toast.success('Placed successfully');
      dispatch(fetchCart());
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Failed to place order');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <div className="container-custom py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title mb-0">Cart</h1>
        {items.length > 0 && (
          <button onClick={() => dispatch(clearCart())} className="btn-outline text-sm">
            Clear cart
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="h-48 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
      ) : items.length === 0 ? (
        <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">Your cart is empty.</p>
          <Link to="/" className="inline-block mt-4 btn-primary">Start shopping</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex gap-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4"
              >
                <img
                  src={item.productImage}
                  alt={item.productTitle}
                  className="w-24 h-24 rounded-md object-cover bg-gray-100 dark:bg-gray-800"
                  loading="lazy"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{item.productTitle}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ₹{Math.round(item.price)} · Qty {item.quantity}
                      </p>
                      {(item.size || item.color) && (
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          {item.size ? `Size: ${item.size}` : ''}{item.size && item.color ? ' · ' : ''}{item.color ? `Color: ${item.color}` : ''}
                        </p>
                      )}
                    </div>
                    <button
                      className="text-sm text-red-600 hover:underline"
                      onClick={() => dispatch(removeFromCart(item.productId))}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <button
                      className="px-3 py-1 rounded-md border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200"
                      onClick={() => handleQtyChange(item.productId, item.quantity - 1)}
                    >
                      -
                    </button>
                    <input
                      value={item.quantity}
                      onChange={(e) => handleQtyChange(item.productId, e.target.value)}
                      className="w-16 text-center px-2 py-1 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                      inputMode="numeric"
                    />
                    <button
                      className="px-3 py-1 rounded-md border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200"
                      onClick={() => handleQtyChange(item.productId, item.quantity + 1)}
                    >
                      +
                    </button>
                    <span className="ml-auto font-semibold text-gray-900 dark:text-white">
                      ₹{Math.round(item.totalPrice)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 h-fit">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Summary</h2>
            <div className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300 mb-2">
              <span>Items</span>
              <span>{items.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300 mb-4">
              <span>Total</span>
              <span className="font-semibold text-gray-900 dark:text-white">₹{Math.round(totalPrice)}</span>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-3">
              <p className="text-sm font-medium text-gray-900 dark:text-white">Place Order</p>
              <div className="grid grid-cols-1 gap-2">
                <input
                  value={shipping.name}
                  onChange={(e) => setShipping((s) => ({ ...s, name: e.target.value }))}
                  placeholder="Full name *"
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <input
                  value={shipping.phone}
                  onChange={(e) => setShipping((s) => ({ ...s, phone: e.target.value }))}
                  placeholder="Phone *"
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={shipping.pincode}
                    onChange={(e) => setShipping((s) => ({ ...s, pincode: e.target.value }))}
                    placeholder="Pincode *"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <input
                    value={shipping.locality}
                    onChange={(e) => setShipping((s) => ({ ...s, locality: e.target.value }))}
                    placeholder="Locality"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
                <textarea
                  value={shipping.address}
                  onChange={(e) => setShipping((s) => ({ ...s, address: e.target.value }))}
                  placeholder="Address *"
                  rows={3}
                  className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={shipping.city}
                    onChange={(e) => setShipping((s) => ({ ...s, city: e.target.value }))}
                    placeholder="City *"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                  <input
                    value={shipping.state}
                    onChange={(e) => setShipping((s) => ({ ...s, state: e.target.value }))}
                    placeholder="State *"
                    className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={!canCheckout || isPlacingOrder}
              >
                {isPlacingOrder ? 'Placing...' : 'Place Order (COD)'}
              </button>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Uses your cart items and delivery details to create an order.
              </p>
              <Link to="/orders" className="block text-center text-sm text-primary font-medium">
                View Orders
              </Link>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
