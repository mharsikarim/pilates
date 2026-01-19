
import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Calendar, Zap, ShieldCheck, Heart, Users, Star, CheckCircle2, ChevronRight } from 'lucide-react';
import { Language } from '../types';

interface HomeProps { lang: Language }

const Home: React.FC<HomeProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  const content = {
    hero: isAr ? 'استعد توازنك وقوة جسمك من منزلك' : 'Restore Your Balance & Strength at Home',
    sub: isAr ? 'منصة بيلاتس العربية الأولى. ١٢ حصة شهرياً، مدربون محترفون، ونتائج ملموسة.' : 'The leading Arabic Pilates platform. 12 monthly classes, expert instructors, and real results.',
    cta: isAr ? 'ابدأ الاستشارة المجانية' : 'Start Free Consultation',
    stats: [
      { num: '+٥٠٠', label: isAr ? 'متدربة سعيدة' : 'Happy Members', icon: Users },
      { num: '+١٥٠', label: isAr ? 'حصة مسجلة' : 'Recorded Classes', icon: Play },
      { num: '٤.٩/٥', label: isAr ? 'تقييم المنصة' : 'Platform Rating', icon: Star },
    ],
    why: [
      { title: isAr ? 'مرونة في الوقت' : 'Time Flexibility', desc: isAr ? 'حصص تناسب جدولك اليومي المزدحم.' : 'Classes that fit your busy daily schedule.' },
      { title: isAr ? 'تركيز على الجوهر' : 'Core Focus', desc: isAr ? 'تقوية عضلات البطن والظهر لتحسين القوام.' : 'Strengthen abs and back to improve posture.' },
      { title: isAr ? 'دعم مستمر' : 'Continuous Support', desc: isAr ? 'فريقنا معك في كل خطوة لتحقيق أهدافك.' : 'Our team is with you every step of the way.' },
    ],
    testimonials: [
      { name: isAr ? 'منيرة فهد' : 'Munira Fahd', text: isAr ? 'غيرت حياتي! كنت أعاني من آلام الظهر والآن أشعر بخفة لم أعهدها.' : 'Life changing! I suffered from back pain and now I feel incredibly light.' },
      { name: isAr ? 'ريما العلي' : 'Rima Al-Ali', text: isAr ? 'المدربات رائعات جداً والتمارين سهلة التطبيق في المنزل.' : 'The instructors are amazing and exercises are easy to follow at home.' },
    ]
  };

  const heroImage = "https://images.unsplash.com/photo-1518611012118-2961d6a44e4a?auto=format&fit=crop&q=80&w=1920";

  return (
    <div className="space-y-0 overflow-hidden">
      {/* Hero Section with Image Background */}
      <section 
        className="relative min-h-[95vh] flex items-center justify-center bg-gray-900 pt-20 px-4 overflow-hidden"
      >
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Pilates background" 
            className="w-full h-full object-cover opacity-60" 
          />
          {/* Overlay to ensure contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-gray-900/90"></div>
        </div>

        <div className="max-w-6xl mx-auto text-center z-10 space-y-12">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20 text-rose-300 font-bold text-sm animate-bounce shadow-xl">
            <Heart size={16} fill="currentColor" />
            {isAr ? 'انضمي لأكبر مجتمع بيلاتس' : 'Join the Largest Pilates Community'}
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black text-white leading-[1.1] tracking-tight drop-shadow-2xl">
            {content.hero}
          </h1>
          
          <p className="text-xl md:text-2xl text-rose-50 max-w-3xl mx-auto leading-relaxed font-bold drop-shadow-md opacity-90">
            {content.sub}
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-6">
            <Link to="/consultation" className="group w-full md:w-auto bg-rose-600 text-white px-12 py-6 rounded-[2.5rem] font-black text-xl hover:bg-rose-500 transition-all shadow-2xl shadow-rose-900/50 flex items-center justify-center gap-3">
              {content.cta}
              <ChevronRight className={`transition-transform group-hover:translate-x-1 ${isAr ? 'rotate-180' : ''}`} />
            </Link>
            <Link to="/classes" className="w-full md:w-auto bg-white/10 backdrop-blur-xl text-white border-2 border-white/20 px-12 py-6 rounded-[2.5rem] font-black text-xl hover:bg-white/20 transition-all flex items-center justify-center gap-2 shadow-lg">
              {isAr ? 'استعراض الحصص' : 'Explore Classes'}
            </Link>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-8 pt-16 border-t border-white/10">
            {content.stats.map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-center text-rose-400 mb-2">
                  <stat.icon size={28} />
                </div>
                <div className="text-3xl md:text-4xl font-black text-white drop-shadow-md">{stat.num}</div>
                <div className="text-sm md:text-base text-rose-100 font-bold opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Pilates Section */}
      <section className="py-32 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-6xl font-black">{isAr ? 'لماذا بيلاتس برو؟' : 'Why Pilates Pro?'}</h2>
            <div className="h-1.5 w-24 bg-rose-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {content.why.map((item, i) => (
              <div key={i} className="group p-12 bg-gray-50 rounded-[3rem] border border-transparent hover:border-rose-200 hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="w-16 h-16 bg-white text-rose-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                  {i === 0 ? <Calendar size={32} /> : i === 1 ? <Zap size={32} /> : <ShieldCheck size={32} />}
                </div>
                <h3 className="text-2xl font-black mb-4 group-hover:text-rose-600 transition-colors">{item.title}</h3>
                <p className="text-gray-500 text-lg leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Visual Section */}
      <section className="py-24 bg-rose-600 text-white px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-black leading-tight">
              {isAr ? 'تمارين مصممة لنمط حياتك' : 'Workouts Designed for Your Lifestyle'}
            </h2>
            <ul className="space-y-6">
              {[
                isAr ? 'بدون معدات معقدة، فقط حصيرة رياضية.' : 'No complex equipment, just a yoga mat.',
                isAr ? 'تركيز على تقنيات التنفس السليم.' : 'Focus on proper breathing techniques.',
                isAr ? 'نتائج تظهر في أول ١٠ جلسات.' : 'Results show in the first 10 sessions.',
                isAr ? 'مجتمع نسائي محفز وآمن.' : 'A safe and motivating women\'s community.'
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-4 text-xl font-medium">
                  <CheckCircle2 className="text-rose-300 flex-shrink-0" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
             <div className="rounded-[4rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
                <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800" alt="Pilates" className="w-full h-[500px] object-cover" />
             </div>
             <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl text-gray-900 hidden md:block">
                <p className="font-black text-2xl text-rose-600">٣٠ دقيقة</p>
                <p className="font-bold text-gray-500">{isAr ? 'هي كل ما تحتاجينه' : 'Is all you need'}</p>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-gray-50 px-4">
        <div className="max-w-5xl mx-auto space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-black">{isAr ? 'قصص نجاح متدرباتنا' : 'Our Members Success Stories'}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            {content.testimonials.map((t, i) => (
              <div key={i} className="bg-white p-12 rounded-[3rem] shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-rose-100 font-black text-9xl leading-none select-none">“</div>
                <div className="space-y-6 relative z-10">
                  <div className="flex gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                  </div>
                  <p className="text-xl font-medium text-gray-600 italic">"{t.text}"</p>
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                    <div className="w-12 h-12 bg-rose-100 rounded-full"></div>
                    <div>
                      <p className="font-black">{t.name}</p>
                      <p className="text-sm text-gray-400">{isAr ? 'عضو بيلاتس برو' : 'Pilates Pro Member'}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 bg-[#fff5f5]">
        <div className="max-w-4xl mx-auto text-center space-y-10 bg-white p-16 rounded-[4rem] shadow-xl border border-rose-50">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
            {isAr ? 'هل أنتِ مستعدة لتغيير حياتك؟' : 'Are you ready to change your life?'}
          </h2>
          <p className="text-xl text-gray-500 font-bold">
            {isAr ? 'ابدأي اليوم ووفري ٤٠٪ على اشتراكك الأول.' : 'Start today and save 40% on your first subscription.'}
          </p>
          <div className="pt-4">
            <Link to="/consultation" className="bg-rose-600 text-white px-16 py-6 rounded-[2.5rem] font-black text-2xl hover:bg-rose-700 transition-all shadow-2xl shadow-rose-200 inline-flex items-center gap-4">
              {isAr ? 'اشتركي الآن' : 'Subscribe Now'}
              <Zap className="fill-current" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
