
export type Level = 'beginner' | 'intermediate' | 'advanced' | 'seniors';
export type Language = 'ar' | 'en';
export type UserRole = 'user' | 'admin';
export type SubscriptionStatus = 'none' | 'pending_assignment' | 'assigned' | 'active';

export interface PilatesClass {
  id: string;
  title: { ar: string; en: string };
  description: { ar: string; en: string };
  level: Level;
  duration: number; // in minutes
  instructor: { ar: string; en: string };
  imageUrl: string;
}

export interface SubscriptionPackage {
  id: string;
  name: { ar: string; en: string };
  price: number;
  features: { ar: string[]; en: string[] };
  recommendedFor: Level[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  isLoggedIn: boolean;
  role: UserRole;
  status: SubscriptionStatus;
  assignedPackageId?: string;
  consultationAnswers?: {
    goal: string;
    level: Level;
  };
}
