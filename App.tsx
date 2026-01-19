
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { User as UserIcon, Globe, Menu, X, LayoutDashboard, LogOut, Settings } from 'lucide-react';
import { Language, User as UserType } from './types';

// Pages
import HomeView from './pages/Home';
import ClassesView from './pages/Classes';
import CheckoutView from './pages/Checkout';
import LoginView from './pages/Login';
import ConsultationView from './pages/Consultation';
import AdminDashboard from './pages/Admin';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<UserType>({ 
    id: '', 
    name: '', 
    email: '', 
    isLoggedIn: false, 
    role: 'user', 
    status: 'none' 
  });

  const toggleLang = () => {
    const newLang = lang === 'ar' ? 'en' : 'ar';
    setLang(newLang);
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const handleLogout = () => {
    setUser({ id: '', name: '', email: '', isLoggedIn: false, role: 'user', status: 'none' });
    setIsMenuOpen(false);
  };

  const t = {
    home: lang === 'ar' ? 'الرئيسية' : 'Home',
    classes: lang === 'ar' ? 'الحصص' : 'Classes',
    subscriptions: lang === 'ar' ? 'الاشتراكات' : 'Subscriptions',
    login: lang === 'ar' ? 'دخول' : 'Login',
    logo: lang === 'ar' ? 'بيلاتس برو' : 'Pilates Pro',
    admin: lang === 'ar' ? 'لوحة التحكم' : 'Admin Panel',
    profile: lang === 'ar' ? 'ملفي الشخصي' : 'My Profile',
    logout: lang === 'ar' ? 'خروج' : 'Logout'
  };

  // Using a high-quality Unsplash image as a placeholder for the logo
  const logoUrl = "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=100&h=100&fit=crop&q=80";

  return (
    <Router>
      <div className={`min-h-screen flex flex-col font-sans ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
        <nav className="sticky top-0 z-[100] bg-white/95 backdrop-blur-md border-b border-gray-100 px-4 py-4 md:px-12">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-sm border border-rose-100 flex items-center justify-center bg-rose-50">
                <img 
                  src={logoUrl} 
                  alt="Pilates Pro Logo" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100?text=PP';
                  }}
                />
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-10 font-bold text-gray-600">
              <Link to="/" className="hover:text-rose-600 transition-colors">{t.home}</Link>
              <Link to="/classes" className="hover:text-rose-600 transition-colors">{t.classes}</Link>
              <Link to="/checkout" className="hover:text-rose-600 transition-colors">{t.subscriptions}</Link>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={toggleLang}
                className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all font-bold text-sm"
              >
                <Globe size={18} className="text-rose-500" />
                <span className="hidden sm:inline">{lang === 'ar' ? 'English' : 'العربية'}</span>
              </button>

              {user.isLoggedIn ? (
                <div className="flex items-center gap-3">
                  {user.role === 'admin' && (
                    <Link 
                      to="/admin" 
                      className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-xl hover:bg-rose-600 transition-all shadow-md text-sm font-black"
                    >
                      <LayoutDashboard size={18} />
                      <span className="hidden lg:inline">{t.admin}</span>
                    </Link>
                  )}
                  <Link 
                    to="/consultation" 
                    className="p-2.5 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-all shadow-sm border border-rose-100"
                    title={t.profile}
                  >
                    <UserIcon size={22} />
                  </Link>
                </div>
              ) : (
                <Link to="/login" className="bg-rose-600 text-white px-6 py-2.5 rounded-2xl font-bold hover:bg-rose-700 transition-all shadow-lg shadow-rose-100">
                  {t.login}
                </Link>
              )}

              <button className="md:hidden