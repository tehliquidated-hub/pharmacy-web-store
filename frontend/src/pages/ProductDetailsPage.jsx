import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import productService from '../services/productService';
import { toast } from 'react-toastify';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await productService.getProduct(id);
        if (res.product) {
          setProduct(res.product);
        } else {
          setError('Продуктът не е намерен.');
        }
      } catch (err) {
        if (err.response?.status === 404) {
          setError('Продуктът не е намерен.');
        } else {
          setError('Грешка при зареждане на продукта. Моля, опитайте отново.');
        }
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    if (product.requiresPrescription) {
      toast.warning('Този продукт изисква рецепта и не може да бъде добавен директно в количката.');
      return;
    }

    if (product.stock <= 0) {
      toast.error('Продуктът не е наличен.');
      return;
    }

    if (quantity > product.stock) {
      toast.error(`Налични са само ${product.stock} бройки.`);
      return;
    }

    addToCart(product, quantity);
    toast.success(`${product.name} (${quantity} бр.) е добавен в количката.`);
  };

  const incrementQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb skeleton */}
          <div className="h-5 bg-gray-200 rounded w-64 mb-8 animate-pulse"></div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image skeleton */}
              <div className="h-96 lg:h-[500px] bg-gray-200 animate-pulse"></div>

              {/* Info skeleton */}
              <div className="p-8 lg:p-10 space-y-6 animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-32"></div>
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <div className="h-10 bg-gray-200 rounded w-40 mt-4"></div>
                <div className="space-y-3 mt-6">
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                </div>
                <div className="h-14 bg-gray-200 rounded-xl w-full mt-6"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">{error}</h2>
          <p className="text-gray-500 mb-8">
            Продуктът, който търсите, може да не съществува или да е бил премахнат.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors duration-200 font-medium"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Назад
            </button>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors duration-200 font-medium"
            >
              Към продуктите
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const stockStatus = () => {
    if (product.stock <= 0) {
      return { text: 'Изчерпан', color: 'text-red-600', bg: 'bg-red-50' };
    }
    if (product.stock <= 10) {
      return { text: `Ограничена наличност (${product.stock} бр.)`, color: 'text-orange-600', bg: 'bg-orange-50' };
    }
    return { text: 'В наличност', color: 'text-emerald-600', bg: 'bg-emerald-50' };
  };

  const stock = stockStatus();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-emerald-600 transition-colors">Начало</Link>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <Link to="/products" className="hover:text-emerald-600 transition-colors">Продукти</Link>
          {product.category && (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <Link
                to={`/products?category=${product.category.id}`}
                className="hover:text-emerald-600 transition-colors"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-800 font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Product Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Product Image */}
            <div className="relative h-80 sm:h-96 lg:h-[500px] bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              ) : null}
              <div className={`${product.imageUrl ? 'hidden' : 'flex'} flex-col items-center justify-center w-full h-full`}>
                <svg className="w-24 h-24 text-emerald-200 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span className="text-emerald-300 text-sm">Няма изображение</span>
              </div>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.requiresPrescription && (
                  <span className="inline-flex items-center gap-1.5 bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    С рецепта
                  </span>
                )}
                {product.stock <= 0 && (
                  <span className="bg-gray-700 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg">
                    Изчерпан
                  </span>
                )}
              </div>
            </div>

            {/* Product Info */}
            <div className="p-8 lg:p-10 flex flex-col">
              {/* Category */}
              {product.category && (
                <Link
                  to={`/products?category=${product.category.id}`}
                  className="inline-flex self-start items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full hover:bg-emerald-100 transition-colors mb-4"
                >
                  {product.category.name}
                </Link>
              )}

              {/* Name */}
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4">
                {product.name}
              </h1>

              {/* Description */}
              {product.description && (
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  {product.description}
                </p>
              )}

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-extrabold text-emerald-700">
                  {parseFloat(product.price).toFixed(2)}
                </span>
                <span className="text-xl font-semibold text-emerald-600">лв.</span>
              </div>

              {/* Stock status */}
              <div className={`inline-flex items-center gap-2 px-4 py-2 ${stock.bg} rounded-full self-start mb-6`}>
                <div className={`w-2.5 h-2.5 rounded-full ${product.stock > 0 ? (product.stock <= 10 ? 'bg-orange-500' : 'bg-emerald-500') : 'bg-red-500'}`}></div>
                <span className={`text-sm font-semibold ${stock.color}`}>{stock.text}</span>
              </div>

              {/* Prescription Warning */}
              {product.requiresPrescription && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                  <div className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <div>
                      <h4 className="text-sm font-bold text-red-700 mb-1">Внимание: Изисква рецепта</h4>
                      <p className="text-sm text-red-600">
                        Този продукт се отпуска само с валидна лекарска рецепта. Моля, консултирайте се с вашия лекар преди употреба.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Product Details */}
              <div className="border-t border-gray-100 pt-6 mb-8 space-y-4">
                <h3 className="text-lg font-bold text-gray-800 mb-3">Детайли за продукта</h3>

                {product.activeIngredient && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Активна съставка</p>
                      <p className="text-gray-800 font-medium">{product.activeIngredient}</p>
                    </div>
                  </div>
                )}

                {product.manufacturer && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Производител</p>
                      <p className="text-gray-800 font-medium">{product.manufacturer}</p>
                    </div>
                  </div>
                )}

                {product.category && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Категория</p>
                      <p className="text-gray-800 font-medium">{product.category.name}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Наличност</p>
                    <p className={`font-medium ${stock.color}`}>
                      {product.stock > 0 ? `${product.stock} бр. в наличност` : 'Изчерпан'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Add to Cart Section */}
              <div className="mt-auto border-t border-gray-100 pt-6">
                {!product.requiresPrescription && product.stock > 0 ? (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button
                        onClick={decrementQuantity}
                        disabled={quantity <= 1}
                        className="px-4 py-3 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="px-6 py-3 text-lg font-bold text-gray-800 border-x border-gray-200 min-w-[60px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={incrementQuantity}
                        disabled={quantity >= product.stock}
                        className="px-4 py-3 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>

                    {/* Add to Cart Button */}
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg font-bold rounded-xl hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                      </svg>
                      Добави в количката
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    {product.requiresPrescription ? (
                      <p className="text-red-600 font-semibold">
                        Този продукт изисква рецепта и не може да бъде поръчан онлайн.
                      </p>
                    ) : (
                      <p className="text-gray-500 font-semibold">
                        Продуктът не е наличен в момента.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Back to Products */}
        <div className="mt-8 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Обратно към продуктите
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
