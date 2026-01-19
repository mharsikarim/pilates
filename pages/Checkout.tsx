
import React, { useState } from 'react';
import { Language, User } from '../types';
import { PACKAGES } from '../constants';
import { CreditCard, Check, Apple, ShieldCheck, Zap, Clock, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CheckoutProps { lang: Language; user: User; setUser: (u: User) => void; }

const Checkout: React.FC<CheckoutProps> = ({ lang, user, setUser }) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();
  const isAr = lang === 'ar';

  const handlePay = () => {
    setIsSuccess(true);
    setUser({ ...user, status: 'active' });
  };

  if (!user.isLoggedIn) {
    navigate('/login');
    return null;
  }

  // Handle Waiting State
  if (user.status === 'pending_assignment') {
    return (
      <div className="max-w-xl mx-auto py-32 px-4 text-center space-y-8">
        <div className="w-24 h-24 bg-rose-50 text-rose-400 rounded-full flex items-center justify-center mx-auto">
          <Clock size={48} />
        </div>
        <h1 className="text-4xl font-black">{isAr ? 'بانتظار تحديد الباقة' : 'Waiting for Assignment'}</h1>
        <p className="text-xl text-gray-500 font-medium">
          {isAr 
            ? 'لم تقم المدربة بعد بتحديد الباقة المناسبة لكِ. نرجو الانتظار قليلاً أو مراسلتنا عبر الواتساب.' 
            : 'The trainer has not assigned a package to your profile yet. Please wait or contact us via WhatsApp.'}
        </p>
        <div className="pt-4">
           <a href="https://wa.me/your-number" className="inline-block bg-green-500 text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-green-600 transition-colors">
             {isAr ? 'تواصل معنا واتساب' : 'Contact us on WhatsApp'}
           </a>
        </div>
      </div>
    );
  }

  // Handle No Consultation State
  if (user.status === 'none') {
    return (
      <div className="max-w-xl mx-auto py-32 px-4 text-center space-y-8">
        <div className="w-24 h-24 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto">
          <Search size={48} />
        </div>
        <h1 className="text-4xl font-black">{isAr ? 'ابدأ بالاستشارة أولاً' : 'Start Consultation First'}</h1>
        <p className="text-xl text-gray-500 font-medium">
          {isAr 
            ? 'لضمان أفضل تجربة، نطلب منكِ تعبئة الاستشارة أولاً لتتمكن المدربة من اختيار الباقة المناسبة لكِ.' 
            : 'To ensure the best experience, please complete the consultation first so the trainer can pick the right package.'}
        </p>
        <button onClick={() => navigate('/consultation')} className="bg-rose-600 text-white px-12 py-5 rounded-[2rem] font-black text-xl">
          {isAr ? 'ابدأ الاستشارة' : 'Start Consultation'}
        </button>
      </div>
    );
  }

  const assignedPkgId = user.assignedPackageId || 'starter';
  const pkg = PACKAGES.find(p => p.id === assignedPkgId) || PACKAGES[0];

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto py-32 px-4 text-center space-y-8 animate-in zoom-in-95 duration-500">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
          <Check size={48} strokeWidth={3} />
        </div>
        <h1 className="text-4xl font-black">{lang === 'ar' ? 'مبارك اشتراكك!' : 'Welcome Aboard!'}</h1>
        <p className="text-xl text-gray-500 font-medium">{lang === 'ar' ? 'أنت الآن مشترك في بيلاتس برو. ستصلك روابط الحصص قريباً.' : 'You are now a member. Class links will be sent soon.'}</p>
        <button onClick={() => navigate('/')} className="bg-rose-600 text-white px-12 py-5 rounded-[2rem] font-black text-xl shadow-xl shadow-rose-200">
          {lang === 'ar' ? 'إلى الحصص' : 'Go to Classes'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-16">
      <div className="space-y-10">
        <div className="space-y-4">
          <span className="bg-rose-100 text-rose-600 px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-widest">
            {lang === 'ar' ? 'باقتك المختارة من المدربة' : 'Trainer Recommended Package'}
          </span>
          <h1 className="text-5xl font-black">{pkg.name[lang]}</h1>
          <div className="flex items-end gap-2">
            <span className="text-6xl font-black text-rose-600">{pkg.price}</span>
            <span className="text-2xl font-bold text-gray-400 mb-2">{lang === 'ar' ? 'ر.س / شهرياً' : 'SAR / Monthly'}</span>
          </div>
        </div>

        <div className="space-y-6 bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
          <h3 className="text-2xl font-bold">{lang === 'ar' ? 'ماذا ستحصل في هذا الشهر؟' : 'What you get this month?'}</h3>
          <ul className="space-y-5">
            {pkg.features[lang].map((f, i) => (
              <li key={i} className="flex items-center gap-4 text-xl font-medium text-gray-600">
                <div className="w-8 h-8 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center flex-shrink-0"><Check size={18} /></div>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-8">
        <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100 space-y-8">
          <h2 className="text-3xl font-black flex items-center gap-3">
            <CreditCard className="text-rose-600" /> {lang === 'ar' ? 'إتمام الدفع' : 'Secure Checkout'}
          </h2>

          <button 
            onClick={handlePay}
            className="w-full bg-black text-white py-5 rounded-[2rem] font-black text-2xl flex items-center justify-center gap-3 hover:bg-gray-900 transition-all shadow-xl shadow-gray-200"
          >
            <Apple size={28} className="fill-current" /> Pay
          </button>

          <div className="relative flex items-center gap-4 text-gray-400 text-xs font-bold uppercase tracking-widest py-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            {lang === 'ar' ? 'أو بطاقة بنكية' : 'Or Credit Card'}
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <div className="space-y-4">
            <input type="text" className="w-full bg-white border border-gray-100 rounded-2xl p-5 outline-none focus:ring-2 ring-rose-500 font-bold" placeholder={lang === 'ar' ? 'رقم البطاقة' : 'Card Number'} />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" className="w-full bg-white border border-gray-100 rounded-2xl p-5 outline-none focus:ring-2 ring-rose-500 font-bold" placeholder="MM/YY" />
              <input type="text" className="w-full bg-white border border-gray-100 rounded-2xl p-5 outline-none focus:ring-2 ring-rose-500 font-bold" placeholder="CVV" />
            </div>
          </div>

          <button 
            onClick={handlePay}
            className="w-full bg-rose-600 text-white py-5 rounded-[2rem] font-black text-xl hover:bg-rose-700 transition-all shadow-2xl shadow-rose-200"
          >
            {lang === 'ar' ? 'اشتراك الآن' : 'Subscribe Now'}
          </button>

          <p className="flex items-center justify-center gap-2 text-sm text-gray-400 font-bold">
            <ShieldCheck size={16} /> {lang === 'ar' ? 'تشفير آمن بنسبة ١٠٠٪' : '100% Secure Encryption'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
