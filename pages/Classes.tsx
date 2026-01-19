import React, { useState } from 'react';
import { MOCK_CLASSES, LEVELS } from '../constants';
import { Language, Level } from '../types';
import { Clock, User as UserIcon, Play, Filter, Flame } from 'lucide-react';

interface ClassesProps { lang: Language }

const Classes: React.FC<ClassesProps> = ({ lang }) => {
  const [activeFilter, setActiveFilter] = useState<Level | 'all'>('all');
  const isAr = lang === 'ar';

  const filteredClasses = activeFilter === 'all' 
    ? MOCK_CLASSES 
    : MOCK_CLASSES.filter(c => c.level === activeFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 py-24 space-y-16">
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight">
          {isAr ? 'مكتبة الحصص' : 'Class Library'}
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 font-medium leading-relaxed">
          {isAr 
            ? 'اكتشفي تشكيلتنا المتنوعة من حصص البيلاتس، من الأساسيات وحتى المستويات المتقدمة، كلها في ٣٠ دقيقة فقط.' 
            : 'Explore our diverse range of Pilates classes, from fundamentals to advanced levels, all in just 30 minutes.'}
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-8 py-3 rounded-full font-black transition-all ${activeFilter === 'all' ? 'bg-rose-600 text-white shadow-lg shadow-rose-100' : 'bg-white text-gray-500 border border-gray-100 hover:border-rose-200'}`}
        >
          {isAr ? 'الكل' : 'All'}
        </button>
        {LEVELS.map(lvl => (
          <button 
            key={lvl.value}
            onClick={() => setActiveFilter(lvl.value)}
            className={`px-8 py-3 rounded-full font-black transition-all ${activeFilter === lvl.value ? 'bg-rose-600 text-white shadow-lg shadow-rose-100' : 'bg-white text-gray-500 border border-gray-100 hover:border-rose-200'}`}
          >
            {lvl.label[lang === 'ar' ? 'ar' : 'e']}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 pt-8">
        {filteredClasses.length > 0 ? filteredClasses.map(cls => (
          <div key={cls.id} className="group bg-white rounded-[3.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col">
            <div className="relative h-72 overflow-hidden">
              <img src={cls.imageUrl} alt={cls.title[lang]} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                <span className="bg-white/90 backdrop-blur-md text-rose-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest shadow-sm border border-rose-50">
                  {LEVELS.find(l => l.value === cls.level)?.label[lang === 'ar' ? 'ar' : 'e']}
                </span>
                <div className="bg-rose-600 text-white p-3 rounded-2xl shadow-xl transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <Flame size={20} fill="currentColor" />
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white flex items-center gap-4 font-black text-sm">
                <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-4 py-2 rounded-xl">
                  <Clock size={16} className="text-rose-400" />
                  <span>{cls.duration} {isAr ? 'دقيقة' : 'min'}</span>
                </div>
              </div>
            </div>

            <div className="p-10 space-y-8 flex-1 flex flex-col">
              <div className="space-y-4 flex-1">
                <h3 className="text-3xl font-black text-gray-900 group-hover:text-rose-600 transition-colors leading-tight">{cls.title[lang]}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{cls.description[lang]}</p>
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <div className="flex items-center gap-3 text-gray-900 font-black">
                  <div className="w-10 h-10 bg-rose-50 rounded-full flex items-center justify-center text-rose-500">
                    <UserIcon size={20} />
                  </div>
                  <span>{cls.instructor[lang]}</span>
                </div>
                
                <button 
                  onClick={() => window.location.hash = '/consultation'}
                  className="bg-gray-900 text-white p-4 rounded-2xl hover:bg-rose-600 transition-all shadow-lg hover:shadow-rose-100"
                >
                  <Play size={20} fill="currentColor" />
                </button>
              </div>
            </div>
          </div>
        )) : (
          <div className="col-span-full py-20 text-center space-y-4">
             <div className="text-6xl">🧘‍♀️</div>
             <p className="text-2xl font-black text-gray-400">{isAr ? 'لا توجد حصص في هذا المستوى بعد.' : 'No classes in this level yet.'}</p>
          </div>
        )}
      </div>

      {/* Benefits Card */}
      <div className="bg-[#fff5f5] rounded-[4rem] p-12 md:p-20 text-center space-y-8">
        <h2 className="text-3xl md:text-5xl font-black">{isAr ? 'لماذا نشترط الاستشارة أولاً؟' : 'Why do we require a consultation?'}</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
          {isAr 
            ? 'لأن كل جسم فريد من نوعه، نساعدكِ في اختيار الحصص التي تناسب قدراتكِ الحالية وأهدافكِ المستقبلية لضمان التقدم دون إصابات.' 
            : 'Because every body is unique, we help you choose classes that match your current abilities and future goals to ensure injury-free progress.'}
        </p>
        <button onClick={() => window.location.hash = '/consultation'} className="bg-rose-600 text-white px-12 py-5 rounded-[2rem] font-black text-xl hover:bg-rose-700 transition-all shadow-2xl shadow-rose-200">
          {isAr ? 'ابدأ رحلتك الآن' : 'Start Your Journey Now'}
        </button>
      </div>
    </div>
  );
};

export default Classes;