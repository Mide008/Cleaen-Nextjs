export interface Device {
  id: number;
  name: string;
  icon: string;
  room: string;
  on: boolean;
  locked: boolean;
  usage: number;
  limit: number;
  category: 'climate' | 'entertainment' | 'appliance' | 'lighting' | 'transport';
}

export interface Challenge {
  id: number;
  title: string;
  desc: string;
  icon: string;
  color: string;
  progress: number;
  target: number;
  current: number;
  unit: string;
  reward: number;
  deadline: string;
  category: 'daily' | 'weekly' | 'monthly';
  joined: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  location: string;
  score: number;
  badge: string;
  change: number;
  avatar: string;
}

export interface UserSettings {
  notifications: {
    email: boolean;
    push: boolean;
    weekly: boolean;
    alerts: boolean;
  };
  privacy: { shareData: boolean; analytics: boolean };
  preferences: {
    ecoMode: boolean;
    darkMode: boolean;
    units: string;
    currency: string;
  };
  alerts: { highUsage: boolean; threshold: number; tips: boolean };
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  avatarUrl?: string;
  phone?: string;
  location?: string;
  bio?: string;
  points: number;
}

export interface Toast {
  id: string;
  title: string;
  message?: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

export interface EnergyData {
  labels: string[];
  data: number[];
}
