
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Language, User, Level } from '../types';
import { ArrowRight, ArrowLeft, Sparkles, CheckCircle, Clock } from 'lucide-react';

interface ConsultationProps { 
  lang: Language; 
  user: User;
  setUser: (u: User) => void;
}

const ConsultationView: React.FC<ConsultationProps> = ({ lang, user, setUser }) => {
  const [step, setStep] = useState(user.status === 'pending_assignment' ? 3 : 1);
  const [answers, setAnswers] = useState<{ goal: string; level: Level | '' }>({ 
    goal: user.consultationAnswers?.goal || '', 
    level: user.consultationAnswers?.level || '' 
  });
  const navigate = useNavigate();

  const handleNext = () => {
    if (step === 2) {
      // User has submitted answers, status becomes pending_assignment
      setUser({ 
        ...user, 
        status: 'pending_assignment', 
        consultationAnswers: { goal: answers.goal, level: answers.level as Level },
        isLoggedIn: true 
      });
      setStep(3);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-24">
      {step === 1 && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-4xl font-black">{lang === 'ar' ? 'ما هو هدفك الأساسي؟' : 'What is your main goal?'}</h1>
          <div className="grid gap-4">
            {['مرونة', 'قوة الجذع', 'خسارة وزن', 'تحسين القوام'].map((goal) => (
              <button 
                key={goal}
                onClick={() => { setAnswers({...answers, goal}); handleNext(); }}
                className="p-6 text-right bg-white border-2 border-gray-100 rounded-3xl hover:border-rose-500 transition-all font-bold text-xl flex justify-between items-center"
              >
                {lang === 'ar' ? goal : 'Goal Example'}
                <Sparkles className="text-rose-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          <h1 className="text-4xl font-black">{lang === 'ar' ? 'كيف تقيم مستواك الحالي؟' : 'How is your current level?'}</h1>
          <div className="grid gap-4">
            {[
              {v: 'beginner', l: 'لم أمارس البيلاتس من قبل', e: 'Never practiced before'},
              {v: 'intermediate', l: 'أمارسه بشكل متقطع', e: 'Practiced occasionally'},
              {v: 'advanced', l: 'مستوى متقدم ومحترف', e: 'Advanced level'}
            ].map((lvl) => (
              <button 
                key={lvl.v}
                onClick={() => setAnswers({...answers, level: lvl.v as Level})}
                className={`p-6 text-right bg-white border-2 rounded-3xl transition-all font-bold text-xl flex justify-between items-center ${answers.level === lvl.v ? 'border-rose-500 bg-rose-50/50' : 'border-gray-100'}`}
              >
                {lang === 'ar' ? lvl.l : lvl.e}
                {answers.level === lvl.v && <CheckCircle className="text-rose-500" />}
              </button>
            ))}
          </div>
          <button 
            disabled={!answers.level}
            onClick={handleNext}
            className="w-full bg-rose-600 text-white py-5 rounded-[2rem] font-black text-xl shadow-xl shadow-rose-200 disabled:opacity-50"
          >
            {lang === 'ar' ? 'تأكيد' : 'Confirm'}
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="text-center space-y-8 animate-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
            <Clock size={48} className="animate-pulse" />
          </div>
          <h1 className="text-4xl font-black">
            {lang === 'ar' ? 'طلبك قيد المراجعة' : 'Your request is being reviewed'}
          </h1>
          <p className="text-xl text-gray-500 font-medium">
            {lang === 'ar' 
              ? 'شكراً لكِ! ستقوم المدربة بمراجعة هدفكِ ومستواكِ وتحديد الباقة الأنسب لكِ خلال ٢٤ ساعة. ستصلكِ رسالة فور التفعيل.' 
              : 'Thank you! The coach will review your goals and level and assign the best package for you within 24 hours. You will be notified once active.'}
          </p>
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-rose-600 text-white py-5 rounded-[2rem] font-black text-xl shadow-xl shadow-rose-200 flex items-center justify-center gap-2"
          >
            {lang === 'ar' ? 'التحقق من حالة الاشتراك' : 'Check Subscription Status'}
            {lang === 'ar' ? <ArrowLeft /> : <ArrowRight />}
          </button>
        </div>
      )}
    </div>
  );
};

export default ConsultationView;
