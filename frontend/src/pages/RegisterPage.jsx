import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const { register, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  if (user) {
    navigate('/', { replace: true });
    return null;
  }

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Името е задължително.';
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'Името трябва да е поне 2 символа.';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Фамилията е задължителна.';
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Фамилията трябва да е поне 2 символа.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Имейлът е задължителен.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Моля, въведете валиден имейл адрес.';
    }

    if (!formData.password) {
      newErrors.password = 'Паролата е задължителна.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Паролата трябва да е поне 6 символа.';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Моля, потвърдете паролата.';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Паролите не съвпадат.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Телефонът е задължителен.';
    } else if (!/^[0-9+\s()-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Моля, въведете валиден телефонен номер.';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Адресът е задължителен.';
    } else if (formData.address.trim().length < 5) {
      newErrors.address = 'Адресът трябва да е поне 5 символа.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    // Also clear confirmPassword error when password changes
    if (name === 'password' && errors.confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Моля, коригирайте грешките във формуляра.');
      return;
    }

    setSubmitting(true);

    try {
      const { confirmPassword, ...userData } = formData;
      await register(userData);
      toast.success('Регистрацията е успешна! Добре дошли!');
      navigate('/');
    } catch (error) {
      const message =
        error.response?.data?.message || 'Грешка при регистрация. Моля, опитайте отново.';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const renderInput = ({
    name,
    label,
    type = 'text',
    placeholder,
    autoComplete,
    icon,
    isPassword = false,
    showPw,
    togglePw,
    colSpan = ''
  }) => (
    <div className={colSpan}>
      <label htmlFor={name} className="block text-sm font-semibold text-gray-700 mb-2">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          {icon}
        </div>
        <input
          id={name}
          name={name}
          type={isPassword ? (showPw ? 'text' : 'password') : type}
          autoComplete={autoComplete}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full pl-11 ${isPassword ? 'pr-12' : 'pr-4'} py-3 border rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 transition-colors duration-200 ${
            errors[name]
              ? 'border-red-300 focus:ring-red-200 focus:border-red-400'
              : 'border-gray-200 focus:ring-emerald-200 focus:border-emerald-400'
          }`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={togglePw}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPw ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.464 6.464m7.072 7.072l3.536 3.536M6.464 6.464L3 3m3.464 3.464l4.242 4.243m0 0L15 15" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        )}
      </div>
      {errors[name] && (
        <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {errors[name]}
        </p>
      )}
    </div>
  );

  const emailIcon = (
    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );

  const userIcon = (
    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  const lockIcon = (
    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  );

  const phoneIcon = (
    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );

  const addressIcon = (
    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-gray-800">Създаване на акаунт</h1>
          <p className="mt-2 text-gray-600">
            Регистрирайте се, за да пазарувате лесно и бързо
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {renderInput({
                name: 'firstName',
                label: 'Име',
                placeholder: 'Иван',
                autoComplete: 'given-name',
                icon: userIcon
              })}

              {renderInput({
                name: 'lastName',
                label: 'Фамилия',
                placeholder: 'Иванов',
                autoComplete: 'family-name',
                icon: userIcon
              })}

              {renderInput({
                name: 'email',
                label: 'Имейл адрес',
                type: 'email',
                placeholder: 'example@mail.bg',
                autoComplete: 'email',
                icon: emailIcon,
                colSpan: 'sm:col-span-2'
              })}

              {renderInput({
                name: 'password',
                label: 'Парола',
                placeholder: 'Минимум 6 символа',
                autoComplete: 'new-password',
                icon: lockIcon,
                isPassword: true,
                showPw: showPassword,
                togglePw: () => setShowPassword(!showPassword)
              })}

              {renderInput({
                name: 'confirmPassword',
                label: 'Потвърдете паролата',
                placeholder: 'Повторете паролата',
                autoComplete: 'new-password',
                icon: lockIcon,
                isPassword: true,
                showPw: showConfirmPassword,
                togglePw: () => setShowConfirmPassword(!showConfirmPassword)
              })}

              {renderInput({
                name: 'phone',
                label: 'Телефон',
                type: 'tel',
                placeholder: '0888 123 456',
                autoComplete: 'tel',
                icon: phoneIcon
              })}

              {renderInput({
                name: 'address',
                label: 'Адрес за доставка',
                placeholder: 'ул. Главна 1, София',
                autoComplete: 'street-address',
                icon: addressIcon
              })}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-8 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg font-semibold rounded-xl hover:from-emerald-700 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  Регистриране...
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                  Регистрация
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-4 text-gray-500">или</span>
            </div>
          </div>

          {/* Login Link */}
          <p className="text-center text-gray-600">
            Вече имате акаунт?{' '}
            <Link
              to="/login"
              className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors duration-200"
            >
              Влезте тук
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
