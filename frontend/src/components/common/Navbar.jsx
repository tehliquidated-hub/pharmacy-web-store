import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-emerald-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">&#9889;</span>
            <span className="font-bold text-xl">Аптека Онлайн</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-emerald-200 transition">Начало</Link>
            <Link to="/products" className="hover:text-emerald-200 transition">Продукти</Link>

            <Link to="/cart" className="relative hover:text-emerald-200 transition">
              Количка
              {getCartCount() > 0 && (
                <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </Link>

            {user ? (
              <>
                <Link to="/orders" className="hover:text-emerald-200 transition">Поръчки</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="bg-emerald-700 px-3 py-1 rounded hover:bg-emerald-800 transition">
                    Admin
                  </Link>
                )}
                <div className="flex items-center space-x-3">
                  <span className="text-emerald-200 text-sm">{user.firstName}</span>
                  <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition"
                  >
                    Изход
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="hover:text-emerald-200 transition">Вход</Link>
                <Link to="/register" className="bg-white text-emerald-600 px-3 py-1 rounded hover:bg-emerald-50 transition">
                  Регистрация
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-emerald-200">Начало</Link>
            <Link to="/products" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-emerald-200">Продукти</Link>
            <Link to="/cart" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-emerald-200">
              Количка ({getCartCount()})
            </Link>
            {user ? (
              <>
                <Link to="/orders" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-emerald-200">Поръчки</Link>
                {user.role === 'admin' && (
                  <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-emerald-200">Admin Panel</Link>
                )}
                <button onClick={handleLogout} className="block w-full text-left py-2 text-red-300 hover:text-red-200">
                  Изход ({user.firstName})
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-emerald-200">Вход</Link>
                <Link to="/register" onClick={() => setIsMenuOpen(false)} className="block py-2 hover:text-emerald-200">Регистрация</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
