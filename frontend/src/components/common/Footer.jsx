import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">Аптека Онлайн</h3>
            <p className="text-sm">
              Вашият надежден онлайн магазин за лекарства, витамини и здравни продукти.
              Бърза доставка в цялата страна.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">Бързи връзки</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition">Начало</Link></li>
              <li><Link to="/products" className="hover:text-white transition">Продукти</Link></li>
              <li><Link to="/cart" className="hover:text-white transition">Количка</Link></li>
              <li><Link to="/login" className="hover:text-white transition">Вход</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">Контакти</h3>
            <ul className="space-y-2 text-sm">
              <li>Телефон: +359 888 123 456</li>
              <li>Email: info@pharmacy.bg</li>
              <li>Адрес: ул. Главна 1, София</li>
              <li>Работно време: Пон-Пет 8:00-20:00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Аптека Онлайн. Всички права запазени.</p>
          <p className="mt-1 text-gray-500">Дипломен проект</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
