import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleQuantityChange = (productId, currentQuantity, delta) => {
    const newQuantity = currentQuantity + delta;
    if (newQuantity <= 0) {
      removeFromCart(productId);
      toast.info('Продуктът беше премахнат от кошницата.');
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemove = (productId, productName) => {
    removeFromCart(productId);
    toast.info(`${productName} беше премахнат от кошницата.`);
  };

  const handleClearCart = () => {
    clearCart();
    toast.info('Кошницата беше изчистена.');
  };

  const handleProceedToCheckout = () => {
    if (!user) {
      toast.warning('Моля, влезте в акаунта си, за да продължите с поръчката.');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  const total = getCartTotal();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-sm p-12">
          <svg
            className="mx-auto h-24 w-24 text-gray-300 mb-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
            />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Кошницата ви е празна</h2>
          <p className="text-gray-500 mb-8">Изглежда, че все още не сте добавили продукти в кошницата си.</p>
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Към продуктите
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Кошница</h1>
        <button
          onClick={handleClearCart}
          className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors duration-200"
        >
          Изчисти кошницата
        </button>
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {/* Header - desktop only */}
            <div className="hidden md:grid md:grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-sm font-semibold text-gray-500 uppercase tracking-wider">
              <div className="col-span-5">Продукт</div>
              <div className="col-span-2 text-center">Цена</div>
              <div className="col-span-3 text-center">Количество</div>
              <div className="col-span-2 text-right">Сума</div>
            </div>

            {/* Items */}
            <ul className="divide-y divide-gray-100">
              {cartItems.map((item) => {
                const subtotal = parseFloat(item.price) * item.quantity;
                return (
                  <li key={item.id} className="px-6 py-5">
                    <div className="md:grid md:grid-cols-12 md:gap-4 md:items-center">
                      {/* Product info */}
                      <div className="col-span-5 flex items-center space-x-4 mb-4 md:mb-0">
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg flex-shrink-0 bg-gray-100"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                          </div>
                        )}
                        <div className="min-w-0">
                          <Link
                            to={`/products/${item.id}`}
                            className="text-sm font-semibold text-gray-800 hover:text-green-600 transition-colors duration-200 line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          <button
                            onClick={() => handleRemove(item.id, item.name)}
                            className="mt-1 text-xs text-red-400 hover:text-red-600 font-medium transition-colors duration-200 md:hidden"
                          >
                            Премахни
                          </button>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="col-span-2 text-center mb-3 md:mb-0">
                        <span className="md:hidden text-xs text-gray-400 mr-2">Цена:</span>
                        <span className="text-sm font-medium text-gray-700">
                          {parseFloat(item.price).toFixed(2)} лв.
                        </span>
                      </div>

                      {/* Quantity controls */}
                      <div className="col-span-3 flex items-center justify-center mb-3 md:mb-0">
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                            className="w-9 h-9 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors duration-150"
                            aria-label="Намали количеството"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                            </svg>
                          </button>
                          <span className="w-10 h-9 flex items-center justify-center text-sm font-semibold text-gray-800 border-x border-gray-200 bg-gray-50">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                            className="w-9 h-9 flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors duration-150"
                            aria-label="Увеличи количеството"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </div>
                      </div>

                      {/* Subtotal & Remove */}
                      <div className="col-span-2 flex items-center justify-between md:justify-end space-x-3">
                        <span className="text-sm font-bold text-gray-800">
                          <span className="md:hidden text-xs text-gray-400 font-normal mr-2">Сума:</span>
                          {subtotal.toFixed(2)} лв.
                        </span>
                        <button
                          onClick={() => handleRemove(item.id, item.name)}
                          className="hidden md:flex items-center justify-center w-8 h-8 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                          aria-label={`Премахни ${item.name}`}
                          title="Премахни"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Continue shopping link */}
          <div className="mt-6">
            <Link
              to="/products"
              className="inline-flex items-center text-sm text-green-600 hover:text-green-700 font-medium transition-colors duration-200"
            >
              <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Продължи пазаруването
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4 mt-8 lg:mt-0">
          <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-800 mb-5">Обобщение</h2>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Продукти ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} бр.)</span>
                <span>{total.toFixed(2)} лв.</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Доставка</span>
                <span className="text-green-600 font-medium">Безплатна</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-gray-800">Общо</span>
                <span className="text-xl font-bold text-green-600">{total.toFixed(2)} лв.</span>
              </div>
            </div>

            <button
              onClick={handleProceedToCheckout}
              className="w-full py-3.5 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <span>Към поръчка</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
