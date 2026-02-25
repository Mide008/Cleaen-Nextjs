import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Device {
  id: number;
  name: string;
  icon: string;
  room: string;
  on: boolean;
  locked: boolean;
  usage: number;
  limit: number;
  category: string;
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
  category: string;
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

export interface User {
  name: string;
  email: string;
  avatar: string;
  points: number;
  phone?: string;
  location?: string;
  bio?: string;
  avatarUrl?: string;
}

export interface Settings {
  notifications: { email: boolean; push: boolean; weekly: boolean; alerts: boolean };
  privacy: { shareData: boolean; analytics: boolean };
  preferences: { ecoMode: boolean; darkMode: boolean; units: string; currency: string };
  alerts: { highUsage: boolean; threshold: number; tips: boolean };
}

interface AppState {
  user: User | null;
  devices: Device[];
  challenges: Challenge[];
  leaderboard: LeaderboardEntry[];
  settings: Settings;
  onboarded: boolean;
  dashPeriod: 'day' | 'week' | 'month';
  analyticsPeriod: 'day' | 'week' | 'month';
  setUser: (user: User | null) => void;
  setDevices: (devices: Device[]) => void;
  toggleDevice: (id: number) => void;
  lockDevice: (id: number) => void;
  setDeviceLimit: (id: number, limit: number) => void;
  toggleChallenge: (id: number) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  setOnboarded: (v: boolean) => void;
  setDashPeriod: (p: 'day' | 'week' | 'month') => void;
  setAnalyticsPeriod: (p: 'day' | 'week' | 'month') => void;
  signOut: () => void;
}

const defaultDevices = (): Device[] => [
  { id: 1, name: 'Living Room AC', icon: '❄️', room: 'Living Room', on: true, locked: false, usage: 2.4, limit: 5.0, category: 'climate' },
  { id: 2, name: 'Smart TV', icon: '📺', room: 'Living Room', on: true, locked: false, usage: 0.3, limit: 2.0, category: 'entertainment' },
  { id: 3, name: 'Kitchen Fridge', icon: '🧊', room: 'Kitchen', on: true, locked: true, usage: 1.8, limit: 3.0, category: 'appliance' },
  { id: 4, name: 'Washing Machine', icon: '🫧', room: 'Laundry', on: false, locked: false, usage: 0.0, limit: 4.0, category: 'appliance' },
  { id: 5, name: 'Bedroom Lights', icon: '💡', room: 'Bedroom', on: true, locked: false, usage: 0.1, limit: 1.0, category: 'lighting' },
  { id: 6, name: 'Office PC', icon: '🖥️', room: 'Office', on: true, locked: false, usage: 0.6, limit: 2.5, category: 'entertainment' },
  { id: 7, name: 'EV Charger', icon: '🔋', room: 'Garage', on: false, locked: false, usage: 0.0, limit: 11.0, category: 'transport' },
  { id: 8, name: 'Water Heater', icon: '🚿', room: 'Bathroom', on: true, locked: false, usage: 3.2, limit: 6.0, category: 'climate' },
  { id: 9, name: 'Garden Lights', icon: '🌿', room: 'Exterior', on: true, locked: false, usage: 0.2, limit: 1.5, category: 'lighting' },
  { id: 10, name: 'Smart Oven', icon: '🍳', room: 'Kitchen', on: false, locked: false, usage: 0.0, limit: 5.0, category: 'appliance' },
];

const defaultChallenges = (): Challenge[] => [
  { id: 1, title: 'Peak Saver', desc: 'Reduce peak-hour consumption by 20% for 7 days straight.', icon: '⚡', color: '#22c55e', progress: 65, target: 7, current: 4.5, unit: 'days', reward: 500, deadline: '5 days left', category: 'daily', joined: true },
  { id: 2, title: 'Solar Champion', desc: 'Generate 50 kWh of solar energy this month.', icon: '☀️', color: '#f59e0b', progress: 40, target: 50, current: 20, unit: 'kWh', reward: 1200, deadline: '18 days left', category: 'monthly', joined: true },
  { id: 3, title: 'Night Owl Buster', desc: 'Keep nighttime energy under 0.5 kWh for 14 consecutive nights.', icon: '🦉', color: '#3b82f6', progress: 28, target: 14, current: 4, unit: 'nights', reward: 800, deadline: '10 days left', category: 'weekly', joined: false },
  { id: 4, title: 'Zero Idle', desc: 'Eliminate standby power waste across all devices for a full week.', icon: '🔌', color: '#8b5cf6', progress: 80, target: 7, current: 5.6, unit: 'days', reward: 600, deadline: '2 days left', category: 'weekly', joined: true },
  { id: 5, title: 'Green Streak', desc: 'Maintain a Cleaen Score above 85 for 30 consecutive days.', icon: '🌿', color: '#22c55e', progress: 53, target: 30, current: 16, unit: 'days', reward: 2000, deadline: '14 days left', category: 'monthly', joined: false },
  { id: 6, title: 'Device Master', desc: 'Turn off all non-essential devices every night for a week.', icon: '💡', color: '#ec4899', progress: 14, target: 7, current: 1, unit: 'nights', reward: 400, deadline: '6 days left', category: 'weekly', joined: false },
];

const defaultLeaderboard = (): LeaderboardEntry[] => [
  { rank: 1, name: 'Aria Chen', location: 'Singapore', score: 9840, badge: '🏆', change: 0, avatar: 'AC' },
  { rank: 2, name: 'Marco Reyes', location: 'Barcelona', score: 9720, badge: '🌟', change: 2, avatar: 'MR' },
  { rank: 3, name: 'Sarah Kimura', location: 'Tokyo', score: 9650, badge: '⚡', change: -1, avatar: 'SK' },
  { rank: 4, name: 'Liam Okafor', location: 'Lagos', score: 9580, badge: '🌿', change: 1, avatar: 'LO' },
  { rank: 5, name: 'Nina Petrova', location: 'Berlin', score: 9420, badge: '🔋', change: -1, avatar: 'NP' },
  { rank: 6, name: 'Kai Nakamura', location: 'Osaka', score: 9300, badge: '☀️', change: 3, avatar: 'KN' },
  { rank: 7, name: 'You', location: 'Lagos, NG', score: 8742, badge: '🏅', change: 4, avatar: 'EP' },
  { rank: 8, name: 'Elena Vasquez', location: 'Mexico City', score: 8640, badge: '', change: -2, avatar: 'EV' },
  { rank: 9, name: 'Omar Al-Rashid', location: 'Dubai', score: 8590, badge: '', change: 0, avatar: 'OA' },
  { rank: 10, name: 'Priya Sharma', location: 'Mumbai', score: 8450, badge: '', change: -1, avatar: 'PS' },
];

const defaultSettings = (): Settings => ({
  notifications: { email: true, push: true, weekly: true, alerts: true },
  privacy: { shareData: false, analytics: true },
  preferences: { ecoMode: false, darkMode: true, units: 'kwh', currency: 'USD' },
  alerts: { highUsage: true, threshold: 80, tips: true },
});

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      devices: defaultDevices(),
      challenges: defaultChallenges(),
      leaderboard: defaultLeaderboard(),
      settings: defaultSettings(),
      onboarded: false,
      dashPeriod: 'week',
      analyticsPeriod: 'week',

      setUser: (user) => set({ user }),
      setDevices: (devices) => set({ devices }),
      toggleDevice: (id) =>
        set((s) => ({
          devices: s.devices.map((d) =>
            d.id === id && !d.locked
              ? { ...d, on: !d.on, usage: !d.on ? +(Math.random() * 2 + 0.3).toFixed(1) : 0 }
              : d
          ),
        })),
      lockDevice: (id) =>
        set((s) => ({
          devices: s.devices.map((d) => (d.id === id ? { ...d, locked: !d.locked } : d)),
        })),
      setDeviceLimit: (id, limit) =>
        set((s) => ({
          devices: s.devices.map((d) => (d.id === id ? { ...d, limit } : d)),
        })),
      toggleChallenge: (id) =>
        set((s) => ({
          challenges: s.challenges.map((c) => (c.id === id ? { ...c, joined: !c.joined } : c)),
        })),
      updateSettings: (partial) =>
        set((s) => ({ settings: { ...s.settings, ...partial } })),
      setOnboarded: (v) => set({ onboarded: v }),
      setDashPeriod: (p) => set({ dashPeriod: p }),
      setAnalyticsPeriod: (p) => set({ analyticsPeriod: p }),
      signOut: () => set({ user: null, onboarded: false }),
    }),
    { name: 'cleaen-store' }
  )
);

export function getEnergyData(period: string) {
  if (period === 'day') return { labels: ['12am','2am','4am','6am','8am','10am','12pm','2pm','4pm','6pm','8pm','10pm'], data: [0.3,0.2,0.1,0.2,1.2,2.1,2.8,3.2,3.5,4.1,3.8,2.4] };
  if (period === 'week') return { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], data: [18.4,22.1,19.8,25.3,21.5,16.2,14.8] };
  return { labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], data: [320,290,265,240,215,230,280,310,270,245,220,198] };
}

export function computeScore(devices: Device[]) {
  const on = devices.filter((d) => d.on);
  const total = on.reduce((s, d) => s + d.usage, 0);
  const max = devices.reduce((s, d) => s + d.limit, 0);
  return Math.max(40, Math.min(100, Math.round(100 - (total / max) * 60)));
}
