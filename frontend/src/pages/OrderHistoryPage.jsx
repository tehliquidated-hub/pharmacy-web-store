import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import orderService from '../services/orderService';
import { toast } from 'react-toastify';

const STATUS_CONFIG = {
  pending: { label: 'Изчакваща', color: 'bg-yellow-100 text-yellow-800' },
  confirmed: { label: 'Потвърдена', color: 'bg-blue-100 text-blue-800' },
  shipped: { label: 'Изпратена', color: 'bg-purple-100 text-purple-800' },
  delivered: { label: 'Доставена', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Отказана', color: 'bg-red-100 text-red-800' },
};

const PAYMENT_LABELS = {
  cash_on_delivery: 'Наложен платеж',
  card: 'Картово плащане',
};

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await orderService.getUserOrders();
      setOrders(data.orders || data || []);
    } catch (err) {
      const message = err.response?.data?.message || 'Неуспешно зареждане на поръчките.';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const toggleExpand = (orderId) => {
    setExpandedOrderId((prev) => (prev === orderId ? null : orderId));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('bg-BG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (status) => {
    const config = STATUS_CONFIG[status] || { label: status, color: 'bg-gray-100 text-gray-800' };
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${config.color}`}>
        {config.label}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-gray-200 rounded mb-8" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex justify-between mb-3">
                <div className="h-5 w-32 bg-gray-200 rounded" />
                <div className="h-5 w-20 bg-gray-200 rounded-full" />
              </div>
              <div className="h-4 w-48 bg-gray-100 rounded mb-2" />
              <div className="h-4 w-36 bg-gray-100 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-sm p-12">
          <svg className="mx-auto h-16 w-16 text-red-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Грешка при зареждане</h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <button
            onClick={fetchOrders}
            className="inline-flex items-center px-5 py-2.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200"
          >
            Опитай отново
          </button>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-sm p-12">
          <svg className="mx-auto h-20 w-20 text-gray-300 mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Нямате поръчки</h2>
          <p className="text-gray-500 mb-8">Все още не сте направили нито една поръчка.</p>
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200"
          >
            Разгледайте продуктите
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Моите поръчки</h1>
        <span className="text-sm text-gray-500">{orders.length} {orders.length === 1 ? 'поръчка' : 'поръчки'}</span>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          const isExpanded = expandedOrderId === order.id;
          const orderItems = order.items || order.OrderItems || [];

          return (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm overflow-hidden transition-shadow duration-200 hover:shadow-md">
              {/* Order header - clickable */}
              <button
                onClick={() => toggleExpand(order.id)}
                className="w-full px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <div className="flex items-center space-x-3 mb-1">
                      <h3 className="text-base font-bold text-gray-800">
                        Поръчка #{order.id}
                      </h3>
                      {getStatusBadge(order.status)}
                    </div>
                    <p className="text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-800">
                        {parseFloat(order.totalAmount).toFixed(2)} лв.
                      </p>
                      <p className="text-xs text-gray-400">
                        {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}
                      </p>
                    </div>
                    <svg
                      className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </button>

              {/* Expanded order details */}
              {isExpanded && (
                <div className="px-6 pb-6 border-t border-gray-100">
                  {/* Shipping address */}
                  {order.shippingAddress && (
                    <div className="mt-4 mb-5 p-4 bg-gray-50 rounded-xl">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
                        <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Адрес за доставка
                      </h4>
                      <p className="text-sm text-gray-600">
                        {typeof order.shippingAddress === 'string'
                          ? order.shippingAddress
                          : `${order.shippingAddress.fullName}, ${order.shippingAddress.address}, ${order.shippingAddress.city} ${order.shippingAddress.postalCode}`}
                      </p>
                      {order.shippingAddress.phone && (
                        <p className="text-sm text-gray-500 mt-1">Тел: {order.shippingAddress.phone}</p>
                      )}
                    </div>
                  )}

                  {/* Order items */}
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Продукти в поръчката</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                          <th className="pb-2">Продукт</th>
                          <th className="pb-2 text-center">Кол.</th>
                          <th className="pb-2 text-right">Цена</th>
                          <th className="pb-2 text-right">Сума</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {orderItems.map((item, index) => {
                          const productName = item.Product?.name || item.productName || item.name || `Продукт #${item.productId}`;
                          const price = parseFloat(item.price);
                          const qty = item.quantity;
                          return (
                            <tr key={item.id || index}>
                              <td className="py-2.5">
                                <span className="text-sm text-gray-700 font-medium">{productName}</span>
                              </td>
                              <td className="py-2.5 text-center text-sm text-gray-600">{qty}</td>
                              <td className="py-2.5 text-right text-sm text-gray-600">{price.toFixed(2)} лв.</td>
                              <td className="py-2.5 text-right text-sm font-semibold text-gray-800">
                                {(price * qty).toFixed(2)} лв.
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr className="border-t border-gray-200">
                          <td colSpan="3" className="pt-3 text-right text-sm font-bold text-gray-800">
                            Общо:
                          </td>
                          <td className="pt-3 text-right text-base font-bold text-green-600">
                            {parseFloat(order.totalAmount).toFixed(2)} лв.
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  {/* Notes */}
                  {order.notes && (
                    <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                      <p className="text-xs font-semibold text-yellow-700 mb-1">Бележки:</p>
                      <p className="text-sm text-yellow-800">{order.notes}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
