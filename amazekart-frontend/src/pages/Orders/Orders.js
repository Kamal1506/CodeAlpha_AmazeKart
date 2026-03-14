import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../../services/api';

const Orders = () => {
  const { user, token } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const run = async () => {
      if (!token) return;
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get('/orders/user');
        setOrders(response.data.data || []);
      } catch (e) {
        setError(e?.response?.data?.message || e.message || 'Failed to fetch orders');
      } finally {
        setIsLoading(false);
      }
    };
    run();
  }, [token]);

  if (!user) {
    return (
      <div className="container-custom py-10">
        <h1 className="section-title">Orders</h1>
        <p className="text-gray-700 dark:text-gray-300">
          Please <Link to="/login" className="text-primary font-medium">login</Link> to view your orders.
        </p>
      </div>
    );
  }

  return (
    <div className="container-custom py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="section-title mb-0">Orders</h1>
        <Link to="/cart" className="btn-outline text-sm">Go to Cart</Link>
      </div>

      {error && (
        <div className="mb-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-200">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="h-48 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
      ) : orders.length === 0 ? (
        <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">No orders yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id || order._id}
              className="rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Order</p>
                  <p className="font-semibold text-gray-900 dark:text-white break-all">{order.id || order._id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
                  <p className="font-semibold text-gray-900 dark:text-white">₹{Math.round(order.finalAmount || order.totalAmount || 0)}</p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
                  Status: {order.orderStatus || '—'}
                </span>
                <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
                  Payment: {order.paymentStatus || '—'}
                </span>
                {order.trackingNumber && (
                  <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
                    Tracking: {order.trackingNumber}
                  </span>
                )}
              </div>

              {Array.isArray(order.items) && order.items.length > 0 && (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {order.items.slice(0, 6).map((item, idx) => (
                    <div key={idx} className="flex gap-3">
                      {item.productImage ? (
                        <img
                          src={item.productImage}
                          alt={item.productTitle}
                          className="w-12 h-12 rounded object-cover bg-gray-100 dark:bg-gray-800"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded bg-gray-100 dark:bg-gray-800" />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.productTitle}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Qty {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
