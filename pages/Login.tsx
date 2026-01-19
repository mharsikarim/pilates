
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Language, User as UserType } from '../types';
import { Mail, Lock, User as UserIcon, CheckCircle, ArrowRight } from 'lucide-react';

interface LoginProps {
  setUser: (user: UserType) => void;
  lang: Language;
}

const Login: React.FC<LoginProps> = ({ setUser, lang }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();
  const isAr = lang === 'ar';

  const t = {
    loginTitle: isAr ? 'مرحباً بعودتك' : 'Welcome Back',
    registerTitle: isAr ? 'حساب جديد' : 'New Account',
    loginSub: isAr ? 'سجل دخولك لمتابعة حصصك وجدولك اليومي' : 'Sign in to follow your daily classes and schedule',
    registerSub: isAr ? 'انضم لرحلة الرشاقة اليوم مع مجتمعنا' : 'Join the fitness journey today with our community',
    fullName: isAr ? 'الاسم الكامل' : 'Full Name',
    namePlaceholder: isAr ? 'أدخل اسمك الثلاثي' : 'Enter your full name',
    emailLabel: isAr ? 'البريد الإلكتروني' : 'Email Address',
    passLabel: isAr ? 'كلمة المرور' : 'Password',
    forgotPass: isAr ? 'نسيت كلمة المرور؟' : 'Forgot password?',
    loginBtn: isAr ? 'تسجيل الدخول' : 'Login',
    registerBtn: isAr ? 'إنشاء حساب' : 'Create Account',
    noAccount: isAr ? 'ليس لديك حساب؟ اشترك الآن' : "Don't have an account? Sign up now",
    hasAccount: isAr ? 'لديك حساب بالفعل؟ سجل دخولك' : 'Already have an account? Sign in',
    orVia: isAr ? 'أو عبر' : 'Or via',
    google: isAr ? 'جوجل' : 'Google',
    facebook: isAr ? 'فيسبوك' : 'Facebook',
    visitor: isAr ? 'زائر بيلاتس' : 'Pilates Visitor'
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Admin special case
    const isAdmin = email.toLowerCase() === 'admin@pilatespro.com';
    
    setUser({
      id: isAdmin ? 'admin-1' : '123',
      name: isAdmin ? (isAr ? 'المدربة' : 'The Trainer') : (name || t.visitor),
      email: email,
      isLoggedIn: true,
      role: isAdmin ? 'admin' : 'user',
      status: isAdmin ? 'active' : 'none'
    });
    
    navigate(isAdmin ? '/admin' : '/');
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-16 bg-[#fffafa] relative overflow-hidden">
      <div className="blob top-0 right-0 -mr-60 bg-rose-200/20"></div>
      <div className="blob bottom-0 left-0 -ml-60 bg-rose-300/10"></div>

      <div className="bg-white w-full max-w-lg rounded-[3.5rem] shadow-2xl shadow-rose-100 overflow-hidden relative z-10 border border-rose-50">
        <div className="bg-rose-600 p-16 text-white text-center space-y-4">
          <div className="bg-white/20 w-20 h-20 rounded-3xl mx-auto flex items-center justify-center mb-4">
            <UserIcon size={40} strokeWidth={2.5} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black">{mode === 'login' ? t.loginTitle : t.registerTitle}</h2>
          <p className="text-rose-100 text-lg font-medium">{mode === 'login' ? t.loginSub : t.registerSub}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-12 md:p-16 space-y-8">
          <p className="text-xs text-center text-gray-400 font-bold bg-gray-50 p-2 rounded-lg">
            {isAr ? 'للتجربة كمدربة: admin@pilatespro.com' : 'To test as admin: admin@pilatespro.com'}
          </p>

          {mode === 'register' && (
            <div className="space-y-3">
              <label className="text-sm font-black text-gray-700 flex items-center gap-2">
                <UserIcon size={18} className="text-rose-500" /> {t.fullName}
              </label>
              <input 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                required
                className="w-full bg-gray-50 border border-gray-100 rounded-[1.5rem] p-5 outline-none focus:ring-4 ring-rose-500/10 focus:border-rose-500 transition-all font-bold" 
                placeholder={t.namePlaceholder} 
              />
            </div>
          )}
          
          <div className="space-y-3">
            <label className="text-sm font-black text-gray-700 flex items-center gap-2">
              <Mail size={18} className="text-rose-500" /> {t.emailLabel}
            </label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-100 rounded-[1.5rem] p-5 outline-none focus:ring-4 ring-rose-500/10 focus:border-rose-500 transition-all font-bold" 
              placeholder="example@mail.com" 
            />
          </div>

          <div className="space-y-3">
            <label className="text-sm font-black text-gray-700 flex items-center gap-2">
              <Lock size={18} className="text-rose-500" /> {t.passLabel}
            </label>
            <input 
              type="password" 
              required
              className="w-full bg-gray-50 border border-gray-100 rounded-[1.5rem] p-5 outline-none focus:ring-4 ring-rose-500/10 focus:border-rose-500 transition-all font-bold" 
              placeholder="********" 
            />
          </div>

          {mode === 'login' && (
            <div className={`${isAr ? 'text-right' : 'text-left'}`}>
              <button type="button" className="text-sm text-rose-600 font-black hover:underline">{t.forgotPass}</button>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-rose-600 text-white py-6 rounded-[2rem] font-black text-xl shadow-2xl shadow-rose-200 hover:bg-rose-700 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
          >
            {mode === 'login' ? t.loginBtn : t.registerBtn}
            <ArrowRight className={isAr ? 'rotate-180' : ''} />
          </button>

          <div className="text-center pt-2">
            <button 
              type="button"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="text-gray-500 font-black hover:text-rose-600 transition-colors text-lg"
            >
              {mode === 'login' ? t.noAccount : t.hasAccount}
            </button>
          </div>
        </form>

        <div className="px-16 pb-16">
          <div className="relative flex items-center gap-4 text-gray-400 text-xs font-black mb-8 uppercase tracking-widest">
            <div className="flex-1 h-px bg-gray-100"></div>
            {t.orVia}
            <div className="flex-1 h-px bg-gray-100"></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 p-4 border-2 border-gray-50 rounded-2xl hover:bg-gray-50 transition-all font-black text-sm">
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" /> {t.google}
            </button>
            <button className="flex items-center justify-center gap-3 p-4 border-2 border-gray-50 rounded-2xl hover:bg-gray-50 transition-all font-black text-sm">
              <img src="https://www.facebook.com/favicon.ico" className="w-5 h-5" alt="Facebook" /> {t.facebook}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
