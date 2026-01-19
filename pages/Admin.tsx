
import React, { useState, useMemo } from 'react';
import { Language, User } from '../types';
import { PACKAGES } from '../constants';
import { 
  Users, 
  UserCheck, 
  TrendingUp, 
  Search, 
  Check, 
  Clock, 
  Sparkles, 
  Info,
  Filter,
  MoreVertical,
  Mail,
  Calendar,
  ChevronRight,
  UserPlus
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AdminDashboardProps { lang: Language; user: User; }

const INITIAL_MOCK_SUBSCRIBERS: User[] = [
  {
    id: 'u1',
    name: 'سارة خالد',
    email: 'sara@example.com',
    isLoggedIn: true,
    role: 'user',
    status: 'pending_assignment',
    consultationAnswers: { goal: 'خسارة وزن', level: 'beginner' }
  },
  {
    id: 'u2',
    name: 'لينا محمد',
    email: 'lina@example.com',
    isLoggedIn: true,
    role: 'user',
    status: 'pending_assignment',
    consultationAnswers: { goal: 'مرونة', level: 'intermediate' }
  },
  {
    id: 'u3',
    name: 'مريم علي',
    email: 'maryam@example.com',
    isLoggedIn: true,
    role: 'user',
    status: 'active',
    assignedPackageId: 'pro'
  },
  {
    id: 'u4',
    name: 'هناء عبدالله',
    email: 'hana@example.com',
    isLoggedIn: true,
    role: 'user',
    status: 'active',
    assignedPackageId: 'starter'
  },
  {
    id: 'u5',
    name: 'نورة السعد',
    email: 'nora.s@example.com',
    isLoggedIn: true,
    role: 'user',
    status: 'assigned',
    assignedPackageId: 'pro'
  }
];

const AdminDashboard: React.FC<AdminDashboardProps> = ({ lang, user }) => {
  const navigate = useNavigate();
  const [subscribers, setSubscribers] = useState(INITIAL_MOCK_SUBSCRIBERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'active'>('all');
  const isAr = lang === 'ar';

  if (!user.isLoggedIn || user.role !== 'admin') {
    navigate('/');
    return null;
  }

  const handleAssign = (userId: string, pkgId: string) => {
    setSubscribers(prev => prev.map(s => 
      s.id === userId ? { ...s, status: 'assigned', assignedPackageId: pkgId } : s
    ));
  };

  const filteredSubscribers = useMemo(() => {
    return subscribers.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           s.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === 'all' || 
                        (activeTab === 'pending' && s.status === 'pending_assignment') ||
                        (activeTab === 'active' && s.status === 'active');
      return matchesSearch && matchesTab;
    });
  }, [subscribers, searchQuery, activeTab]);

  const stats = [
    { 
      title: isAr ? 'إجمالي المشتركين' : 'Total Members', 
      val: subscribers.length, 
      icon: Users, 
      color: 'text-blue-600', 
      bg: 'bg-blue-50',
      trend: '+12%'
    },
    { 
      title: isAr ? 'بانتظار التخصيص' : 'Pending Review', 
      val: subscribers.filter(s => s.status === 'pending_assignment').length, 
      icon: Clock, 
      color: 'text-rose-600', 
      bg: 'bg-rose-50',
      trend: 'High priority'
    },
    { 
      title: isAr ? 'المشتركين النشطين' : 'Active Members', 
      val: subscribers.filter(s => s.status === 'active' || s.status === 'assigned').length, 
      icon: UserCheck, 
      color: 'text-green-600', 
      bg: 'bg-green-50',
      trend: '94% Retention'
    },
    { 
      title: isAr ? 'الدخل الشهري' : 'Monthly Rev', 
      val: '٨,٤٥٠ ر.س', 
      icon: TrendingUp, 
      color: 'text-purple-600', 
      bg: 'bg-purple-50',
      trend: '+5.4%'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12 min-h-screen">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
            {isAr ? 'لوحة تحكم المدربة' : 'Coach Dashboard'}
          </h1>
          <p className="text-gray-500 font-bold text-lg">
            {isAr ? 'إدارة المشتركات، تخصيص الباقات، ومتابعة النمو.' : 'Manage members, assign packages, and track growth.'}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative group flex-1 md:flex-none">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'البحث عن مشتركة...' : 'Search member...'} 
              className="bg-white border border-gray-200 rounded-2xl py-4 pr-12 pl-6 outline-none focus:ring-4 ring-rose-500/10 focus:border-rose-500 transition-all font-bold w-full md:w-80 shadow-sm"
            />
          </div>
          <button className="bg-rose-600 text-white p-4 rounded-2xl shadow-lg shadow-rose-100 hover:bg-rose-700 transition-all flex items-center gap-2 font-bold">
            <UserPlus size={20} />
            <span className="hidden sm:inline">{isAr ? 'إضافة مشتركة' : 'Add Member'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="flex justify-between items-start">
              <div className={`w-14 h-14 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center`}>
                <s.icon size={28} />
              </div>
              <span className={`text-xs font-black px-2 py-1 rounded-lg ${s.bg} ${s.color}`}>
                {s.trend}
              </span>
            </div>
            <div>
              <p className="text-gray-400 font-bold text-sm uppercase tracking-wider">{s.title}</p>
              <p className="text-4xl font-black text-gray-900">{s.val}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-8">
        <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-2xl w-fit">
          <button onClick={() => setActiveTab('all')} className={`px-6 py-2.5 rounded-xl font-black text-sm transition-all ${activeTab === 'all' ? 'bg-white text-rose-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>{isAr ? 'الكل' : 'All'}</button>
          <button onClick={() => setActiveTab('pending')} className={`px-6 py-2.5 rounded-xl font-black text-sm transition-all ${activeTab === 'pending' ? 'bg-white text-rose-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>{isAr ? 'بانتظار المراجعة' : 'Pending'}</button>
          <button onClick={() => setActiveTab('active')} className={`px-6 py-2.5 rounded-xl font-black text-sm transition-all ${activeTab === 'active' ? 'bg-white text-rose-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>{isAr ? 'النشطين' : 'Active'}</button>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
                <h2 className="text-2xl font-black flex items-center gap-3 text-gray-900">
                  <Users className="text-rose-600" />
                  {isAr ? 'سجل المشتركات' : 'Members Directory'}
                </h2>
                <button className="text-gray-400 hover:text-rose-600 transition-colors">
                  <Filter size={20} />
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-white text-gray-400 text-xs font-black uppercase tracking-widest border-b border-gray-50">
                      <th className="px-8 py-6">{isAr ? 'المشتركة' : 'Member'}</th>
                      <th className="px-8 py-6">{isAr ? 'الحالة' : 'Status'}</th>
                      <th className="px-8 py-6">{isAr ? 'الباقة' : 'Package'}</th>
                      <th className="px-8 py-6 text-center">{isAr ? 'إجراءات' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredSubscribers.map(u => (
                      <tr key={u.id} className="hover:bg-rose-50/30 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-black group-hover:bg-rose-100 group-hover:text-rose-600 transition-all">
                              {u.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-black text-gray-900 text-lg">{u.name}</div>
                              <div className="text-sm text-gray-400 font-bold">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-4 py-1.5 rounded-full text-xs font-black flex items-center gap-2 w-fit
                            ${u.status === 'active' ? 'bg-green-100 text-green-600' : 
                              u.status === 'pending_assignment' ? 'bg-amber-100 text-amber-600' : 
                              'bg-blue-100 text-blue-600'}
                          `}>
                            {u.status === 'active' ? <Check size={12} /> : <Clock size={12} />}
                            {u.status === 'active' ? (isAr ? 'نشط' : 'Active') : 
                             u.status === 'pending_assignment' ? (isAr ? 'بانتظار التخصيص' : 'Pending Review') : 
                             (isAr ? 'تم التخصيص' : 'Assigned')}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          {u.assignedPackageId ? (
                            <span className="font-bold text-gray-600 text-sm">
                              {PACKAGES.find(p => p.id === u.assignedPackageId)?.name[lang]}
                            </span>
                          ) : (
                            <span className="text-gray-300 italic text-sm">{isAr ? 'لم يحدد بعد' : 'Not set'}</span>
                          )}
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center justify-center gap-2">
                            {u.status === 'pending_assignment' ? (
                              <div className="flex gap-1">
                                <button 
                                  onClick={() => handleAssign(u.id, 'starter')}
                                  className="p-2.5 bg-gray-100 text-gray-600 rounded-xl hover:bg-rose-600 hover:text-white transition-all"
                                >
                                  <Check size={18} />
                                </button>
                                <button 
                                  onClick={() => handleAssign(u.id, 'pro')}
                                  className="p-2.5 bg-gray-900 text-white rounded-xl hover:bg-rose-600 transition-all"
                                >
                                  <Sparkles size={18} />
                                </button>
                              </div>
                            ) : (
                              <button className="p-2.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all">
                                <MoreVertical size={20} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-gray-900 text-white p-10 rounded-[3.5rem] space-y-8 shadow-2xl relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                <h2 className="text-2xl font-black flex items-center gap-3">
                  <TrendingUp className="text-rose-500" />
                  {isAr ? 'تحليلات سريعة' : 'Quick Glance'}
                </h2>
                
                <div className="space-y-6">
                  {[
                    { l: isAr ? 'مبتدئ' : 'Beginner', p: 65, c: 'bg-rose-500' },
                    { l: isAr ? 'متوسط' : 'Intermediate', p: 25, c: 'bg-blue-500' },
                    { l: isAr ? 'متقدم' : 'Advanced', p: 10, c: 'bg-green-500' }
                  ].map((lvl, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm font-black uppercase tracking-wider">
                        <span className="text-gray-400">{lvl.l}</span>
                        <span>{lvl.p}%</span>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full ${lvl.c} transition-all duration-1000`} style={{ width: `${lvl.p}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-xl font-black flex items-center gap-3 text-gray-900">
                <Info className="text-rose-600" />
                {isAr ? 'تنبيهات النظام' : 'System Alerts'}
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar size={18} />
                  </div>
                  <p className="text-sm font-bold text-gray-600 leading-snug">{isAr ? '٤ اشتراكات ستنتهي صلاحيتها قريباً.' : '4 subscriptions expire soon.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
