import React, { useState, useEffect, useCallback } from 'react';
import productService from '../services/productService';
import orderService from '../services/orderService';
import { toast } from 'react-toastify';

const STATUS_CONFIG = {
  pending: { label: 'Изчакваща', color: 'bg-yellow-100 text-yellow-800' },
  confirmed: { label: 'Потвърдена', color: 'bg-blue-100 text-blue-800' },
  shipped: { label: 'Изпратена', color: 'bg-purple-100 text-purple-800' },
  delivered: { label: 'Доставена', color: 'bg-green-100 text-green-800' },
  cancelled: { label: 'Отказана', color: 'bg-red-100 text-red-800' },
};

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Изчакваща' },
  { value: 'confirmed', label: 'Потвърдена' },
  { value: 'shipped', label: 'Изпратена' },
  { value: 'delivered', label: 'Доставена' },
  { value: 'cancelled', label: 'Отказана' },
];

const EMPTY_PRODUCT = {
  name: '',
  description: '',
  price: '',
  stock: '',
  categoryId: '',
  manufacturer: '',
  activeIngredient: '',
  requiresPrescription: false,
  imageUrl: '',
};

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('products');

  // Products state
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({ ...EMPTY_PRODUCT });
  const [productFormErrors, setProductFormErrors] = useState({});
  const [savingProduct, setSavingProduct] = useState(false);

  // Orders state
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  // Statistics
  const [stats, setStats] = useState({ totalProducts: 0, totalOrders: 0, totalRevenue: 0 });

  // ─── Data Fetching ───────────────────────────────────────────

  const fetchProducts = useCallback(async () => {
    try {
      setLoadingProducts(true);
      const data = await productService.getProducts();
      const productsList = data.products || data || [];
      setProducts(productsList);
      setStats((prev) => ({ ...prev, totalProducts: productsList.length }));
    } catch (err) {
      toast.error('Грешка при зареждане на продуктите.');
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await productService.getCategories();
      setCategories(data.categories || data || []);
    } catch (err) {
      toast.error('Грешка при зареждане на категориите.');
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    try {
      setLoadingOrders(true);
      const data = await orderService.getAllOrders();
      const ordersList = data.orders || data || [];
      setOrders(ordersList);
      const revenue = ordersList.reduce((sum, o) => sum + parseFloat(o.totalAmount || 0), 0);
      setStats((prev) => ({ ...prev, totalOrders: ordersList.length, totalRevenue: revenue }));
    } catch (err) {
      toast.error('Грешка при зареждане на поръчките.');
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchOrders();
  }, [fetchProducts, fetchCategories, fetchOrders]);

  // ─── Product CRUD ────────────────────────────────────────────

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({ ...EMPTY_PRODUCT });
    setProductFormErrors({});
    setShowProductModal(true);
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name || '',
      description: product.description || '',
      price: product.price?.toString() || '',
      stock: product.stock?.toString() || '',
      categoryId: product.categoryId?.toString() || '',
      manufacturer: product.manufacturer || '',
      activeIngredient: product.activeIngredient || '',
      requiresPrescription: product.requiresPrescription || false,
      imageUrl: product.imageUrl || '',
    });
    setProductFormErrors({});
    setShowProductModal(true);
  };

  const closeProductModal = () => {
    setShowProductModal(false);
    setEditingProduct(null);
    setProductForm({ ...EMPTY_PRODUCT });
    setProductFormErrors({});
  };

  const validateProductForm = () => {
    const errs = {};
    if (!productForm.name.trim()) errs.name = 'Задължително поле.';
    if (!productForm.price || isNaN(productForm.price) || parseFloat(productForm.price) <= 0)
      errs.price = 'Въведете валидна цена.';
    if (productForm.stock === '' || isNaN(productForm.stock) || parseInt(productForm.stock) < 0)
      errs.stock = 'Въведете валидна наличност.';
    setProductFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleProductFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (productFormErrors[name]) {
      setProductFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!validateProductForm()) return;

    setSavingProduct(true);
    try {
      const payload = {
        ...productForm,
        price: parseFloat(productForm.price),
        stock: parseInt(productForm.stock),
        categoryId: productForm.categoryId ? parseInt(productForm.categoryId) : null,
      };

      if (editingProduct) {
        await productService.updateProduct(editingProduct.id, payload);
        toast.success('Продуктът беше обновен успешно.');
      } else {
        await productService.createProduct(payload);
        toast.success('Продуктът беше създаден успешно.');
      }

      closeProductModal();
      fetchProducts();
    } catch (err) {
      const message = err.response?.data?.message || 'Грешка при запазване на продукта.';
      toast.error(message);
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`Сигурни ли сте, че искате да изтриете "${product.name}"?`)) return;

    try {
      await productService.deleteProduct(product.id);
      toast.success('Продуктът беше изтрит.');
      fetchProducts();
    } catch (err) {
      const message = err.response?.data?.message || 'Грешка при изтриване на продукта.';
      toast.error(message);
    }
  };

  // ─── Order Status Update ─────────────────────────────────────

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingOrderId(orderId);
    try {
      await orderService.updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      toast.success('Статусът на поръчката беше обновен.');
    } catch (err) {
      const message = err.response?.data?.message || 'Грешка при обновяване на статуса.';
      toast.error(message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // ─── Helpers ─────────────────────────────────────────────────

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('bg-BG', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // ─── Render ──────────────────────────────────────────────────

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Админ панел</h1>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-500">Общо продукти</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalProducts}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-500">Общо поръчки</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalOrders}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-500">Общ приход</p>
              <p className="text-2xl font-bold text-gray-800">{stats.totalRevenue.toFixed(2)} лв.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-xl p-1 mb-8 max-w-xs">
        <button
          onClick={() => setActiveTab('products')}
          className={`flex-1 py-2.5 px-4 text-sm font-semibold rounded-lg transition-all duration-200 ${
            activeTab === 'products'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Продукти
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex-1 py-2.5 px-4 text-sm font-semibold rounded-lg transition-all duration-200 ${
            activeTab === 'orders'
              ? 'bg-white text-gray-800 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Поръчки
        </button>
      </div>

      {/* ═══════════ PRODUCTS TAB ═══════════ */}
      {activeTab === 'products' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Продукти</h2>
            <button
              onClick={openAddProduct}
              className="inline-flex items-center px-4 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200"
            >
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Добави продукт
            </button>
          </div>

          {loadingProducts ? (
            <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
              <svg className="animate-spin h-8 w-8 text-green-600 mx-auto mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="text-gray-500">Зареждане на продуктите...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
              <p className="text-gray-500 mb-4">Няма намерени продукти.</p>
              <button onClick={openAddProduct} className="text-green-600 font-semibold hover:text-green-700">
                Добавете първия продукт
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Продукт</th>
                      <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Категория</th>
                      <th className="px-5 py-3.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Цена</th>
                      <th className="px-5 py-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Наличност</th>
                      <th className="px-5 py-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Рецепта</th>
                      <th className="px-5 py-3.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {products.map((product) => {
                      const category = categories.find((c) => c.id === product.categoryId);
                      return (
                        <tr key={product.id} className="hover:bg-gray-50 transition-colors duration-150">
                          <td className="px-5 py-4">
                            <div className="flex items-center space-x-3">
                              {product.imageUrl ? (
                                <img src={product.imageUrl} alt={product.name} className="w-10 h-10 object-cover rounded-lg flex-shrink-0" />
                              ) : (
                                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                  <svg className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                  </svg>
                                </div>
                              )}
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-gray-800 truncate max-w-xs">{product.name}</p>
                                {product.manufacturer && (
                                  <p className="text-xs text-gray-400 truncate">{product.manufacturer}</p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600">
                            {category?.name || '-'}
                          </td>
                          <td className="px-5 py-4 text-sm font-semibold text-gray-800 text-right">
                            {parseFloat(product.price).toFixed(2)} лв.
                          </td>
                          <td className="px-5 py-4 text-center">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                                product.stock > 10
                                  ? 'bg-green-100 text-green-700'
                                  : product.stock > 0
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {product.stock}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-center text-sm">
                            {product.requiresPrescription ? (
                              <span className="text-red-500 font-semibold">Да</span>
                            ) : (
                              <span className="text-gray-400">Не</span>
                            )}
                          </td>
                          <td className="px-5 py-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={() => openEditProduct(product)}
                                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
                                title="Редактирай"
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product)}
                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200"
                                title="Изтрий"
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══════════ ORDERS TAB ═══════════ */}
      {activeTab === 'orders' && (
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-6">Поръчки</h2>

          {loadingOrders ? (
            <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
              <svg className="animate-spin h-8 w-8 text-green-600 mx-auto mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="text-gray-500">Зареждане на поръчките...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
              <p className="text-gray-500">Няма намерени поръчки.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                      <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ID</th>
                      <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Клиент</th>
                      <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Дата</th>
                      <th className="px-5 py-3.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Сума</th>
                      <th className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Плащане</th>
                      <th className="px-5 py-3.5 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Статус</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {orders.map((order) => {
                      const userName = order.User?.name || order.userName || `Потребител #${order.userId}`;
                      return (
                        <tr key={order.id} className="hover:bg-gray-50 transition-colors duration-150">
                          <td className="px-5 py-4 text-sm font-semibold text-gray-800">#{order.id}</td>
                          <td className="px-5 py-4">
                            <div>
                              <p className="text-sm font-medium text-gray-800">{userName}</p>
                              {order.User?.email && (
                                <p className="text-xs text-gray-400">{order.User.email}</p>
                              )}
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600">{formatDate(order.createdAt)}</td>
                          <td className="px-5 py-4 text-sm font-semibold text-gray-800 text-right">
                            {parseFloat(order.totalAmount).toFixed(2)} лв.
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600">
                            {order.paymentMethod === 'cash_on_delivery' ? 'Наложен платеж' : 'Карта'}
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center justify-center">
                              <select
                                value={order.status}
                                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                disabled={updatingOrderId === order.id}
                                className={`text-xs font-semibold rounded-lg px-3 py-1.5 border-0 focus:ring-2 focus:ring-green-500 cursor-pointer transition-all duration-200 ${
                                  updatingOrderId === order.id ? 'opacity-50 cursor-wait' : ''
                                } ${STATUS_CONFIG[order.status]?.color || 'bg-gray-100 text-gray-800'}`}
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ═══════════ PRODUCT MODAL ═══════════ */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={closeProductModal} />

          {/* Modal */}
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-white rounded-t-2xl px-6 py-4 border-b border-gray-100 flex items-center justify-between z-10">
                <h3 className="text-lg font-bold text-gray-800">
                  {editingProduct ? 'Редактиране на продукт' : 'Добавяне на продукт'}
                </h3>
                <button
                  onClick={closeProductModal}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all duration-200"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSaveProduct} className="p-6 space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="prod-name" className="block text-sm font-medium text-gray-700 mb-1">
                    Наименование *
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    name="name"
                    value={productForm.name}
                    onChange={handleProductFormChange}
                    className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                      productFormErrors.name ? 'border-red-400 bg-red-50' : 'border-gray-200'
                    }`}
                    placeholder="Наименование на продукта"
                  />
                  {productFormErrors.name && <p className="mt-1 text-xs text-red-500">{productFormErrors.name}</p>}
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="prod-desc" className="block text-sm font-medium text-gray-700 mb-1">
                    Описание
                  </label>
                  <textarea
                    id="prod-desc"
                    name="description"
                    value={productForm.description}
                    onChange={handleProductFormChange}
                    rows={3}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    placeholder="Описание на продукта"
                  />
                </div>

                {/* Price & Stock */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="prod-price" className="block text-sm font-medium text-gray-700 mb-1">
                      Цена (лв.) *
                    </label>
                    <input
                      id="prod-price"
                      type="number"
                      name="price"
                      value={productForm.price}
                      onChange={handleProductFormChange}
                      step="0.01"
                      min="0"
                      className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                        productFormErrors.price ? 'border-red-400 bg-red-50' : 'border-gray-200'
                      }`}
                      placeholder="0.00"
                    />
                    {productFormErrors.price && <p className="mt-1 text-xs text-red-500">{productFormErrors.price}</p>}
                  </div>
                  <div>
                    <label htmlFor="prod-stock" className="block text-sm font-medium text-gray-700 mb-1">
                      Наличност *
                    </label>
                    <input
                      id="prod-stock"
                      type="number"
                      name="stock"
                      value={productForm.stock}
                      onChange={handleProductFormChange}
                      min="0"
                      className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent ${
                        productFormErrors.stock ? 'border-red-400 bg-red-50' : 'border-gray-200'
                      }`}
                      placeholder="0"
                    />
                    {productFormErrors.stock && <p className="mt-1 text-xs text-red-500">{productFormErrors.stock}</p>}
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label htmlFor="prod-category" className="block text-sm font-medium text-gray-700 mb-1">
                    Категория
                  </label>
                  <select
                    id="prod-category"
                    name="categoryId"
                    value={productForm.categoryId}
                    onChange={handleProductFormChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                  >
                    <option value="">-- Без категория --</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Manufacturer & Active Ingredient */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="prod-manufacturer" className="block text-sm font-medium text-gray-700 mb-1">
                      Производител
                    </label>
                    <input
                      id="prod-manufacturer"
                      type="text"
                      name="manufacturer"
                      value={productForm.manufacturer}
                      onChange={handleProductFormChange}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Производител"
                    />
                  </div>
                  <div>
                    <label htmlFor="prod-activeIngredient" className="block text-sm font-medium text-gray-700 mb-1">
                      Активна съставка
                    </label>
                    <input
                      id="prod-activeIngredient"
                      type="text"
                      name="activeIngredient"
                      value={productForm.activeIngredient}
                      onChange={handleProductFormChange}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Активна съставка"
                    />
                  </div>
                </div>

                {/* Image URL */}
                <div>
                  <label htmlFor="prod-imageUrl" className="block text-sm font-medium text-gray-700 mb-1">
                    URL на изображение
                  </label>
                  <input
                    id="prod-imageUrl"
                    type="url"
                    name="imageUrl"
                    value={productForm.imageUrl}
                    onChange={handleProductFormChange}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                {/* Requires Prescription */}
                <div className="flex items-center space-x-3">
                  <input
                    id="prod-prescription"
                    type="checkbox"
                    name="requiresPrescription"
                    checked={productForm.requiresPrescription}
                    onChange={handleProductFormChange}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                  />
                  <label htmlFor="prod-prescription" className="text-sm font-medium text-gray-700">
                    Изисква рецепта
                  </label>
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-end space-x-3 pt-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={closeProductModal}
                    className="px-5 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                  >
                    Отказ
                  </button>
                  <button
                    type="submit"
                    disabled={savingProduct}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center"
                  >
                    {savingProduct ? (
                      <>
                        <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Запазване...
                      </>
                    ) : (
                      editingProduct ? 'Запази промените' : 'Създай продукт'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
