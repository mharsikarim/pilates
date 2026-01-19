import { PilatesClass, Level, SubscriptionPackage } from './types';

export const LEVELS: { value: Level; label: { ar: string; e: string } }[] = [
  { value: 'beginner', label: { ar: 'مبتدئ', e: 'Beginner' } },
  { value: 'intermediate', label: { ar: 'متوسط', e: 'Intermediate' } },
  { value: 'advanced', label: { ar: 'متقدم', e: 'Advanced' } },
  { value: 'seniors', label: { ar: 'كبار السن', e: 'Seniors' } },
];

export const PACKAGES: SubscriptionPackage[] = [
  {
    id: 'starter',
    name: { ar: 'الباقة التأسيسية', en: 'Starter Package' },
    price: 199,
    recommendedFor: ['beginner', 'seniors'],
    features: {
      ar: [
        '12 حصة مباشرة شهرياً',
        'متابعة أسبوعية عبر الواتساب',
        'خطة تغذية أولية',
        'دخول لمكتبة التمارين المسجلة',
        'دعم فني 24/7'
      ],
      en: [
        '12 Live Classes Monthly',
        'Weekly WhatsApp Follow-up',
        'Initial Nutrition Plan',
        'Access to Recorded Library',
        '24/7 Technical Support'
      ]
    }
  },
  {
    id: 'pro',
    name: { ar: 'الباقة الاحترافية', en: 'Pro Package' },
    price: 299,
    recommendedFor: ['intermediate', 'advanced'],
    features: {
      ar: [
        '12 حصة متقدمة شهرياً',
        'جلسة استشارية فردية مجانية',
        'خطة رياضية مخصصة للأهداف',
        'أولوية الحجز في الحصص المباشرة',
        'مجموعات تحفيزية خاصة'
      ],
      en: [
        '12 Advanced Classes Monthly',
        'Free 1-on-1 Consultation Session',
        'Goal-oriented Fitness Plan',
        'Priority Live Class Booking',
        'Private Motivational Groups'
      ]
    }
  }
];

export const MOCK_CLASSES: PilatesClass[] = [
  {
    id: '1',
    title: { ar: 'أساسيات التحكم والتنفس', en: 'Control & Breath Fundamentals' },
    description: { ar: 'ركز على تقنيات التنفس الصحيحة وبناء القوة من المركز.', en: 'Focus on proper breathing techniques and core strength building.' },
    level: 'beginner',
    duration: 30,
    instructor: { ar: 'سارة أحمد', en: 'Sarah Ahmed' },
    imageUrl: 'https://images.unsplash.com/photo-1518611012118-2961d6a44e4a?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: { ar: 'تحدي القوة والمرونة', en: 'Strength & Flow Challenge' },
    description: { ar: 'مستوى متوسط يجمع بين حركات بيلاتس الكلاسيكية وتحديات التوازن.', en: 'Intermediate level blending classical pilates with balance challenges.' },
    level: 'intermediate',
    duration: 35,
    instructor: { ar: 'ليلى مراد', en: 'Layla Murad' },
    imageUrl: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: { ar: 'بيلاتس لكبار السن', en: 'Pilates for Seniors' },
    description: { ar: 'تمارين لطيفة تركز على صحة المفاصل وتحسين القوام العام.', en: 'Gentle exercises focusing on joint health and posture improvement.' },
    level: 'seniors',
    duration: 25,
    instructor: { ar: 'نورة السالم', en: 'Nora Al-Salem' },
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    title: { ar: 'إتقان بيلاتس المتقدم', en: 'Advanced Pilates Mastery' },
    description: { ar: 'تمارين مكثفة تتطلب تحكماً عالياً وقوة جسدية فائقة.', en: 'Intensive workouts requiring high control and superior physical strength.' },
    level: 'advanced',
    duration: 45,
    instructor: { ar: 'فهد عبدالله', en: 'Fahad Abdullah' },
    imageUrl: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '5',
    title: { ar: 'بيلاتس لآلام الظهر', en: 'Back Pain Relief Pilates' },
    description: { ar: 'تمارين علاجية لتقوية عضلات الظهر وتخفيف الضغط على العمود الفقري.', en: 'Therapeutic exercises to strengthen back muscles and relieve spinal pressure.' },
    level: 'beginner',
    duration: 30,
    instructor: { ar: 'سارة أحمد', en: 'Sarah Ahmed' },
    imageUrl: 'https://images.unsplash.com/photo-1522845015757-50bce044e5da?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '6',
    title: { ar: 'تنسيق الجسم بالكامل', en: 'Full Body Sculpt' },
    description: { ar: 'تمارين شاملة لكل عضلات الجسم لزيادة اللياقة والنشاط.', en: 'Comprehensive exercises for all body muscles to boost fitness.' },
    level: 'intermediate',
    duration: 40,
    instructor: { ar: 'ليلى مراد', en: 'Layla Murad' },
    imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=800',
  }
];