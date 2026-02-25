'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Device, Challenge, LeaderboardEntry, User, UserSettings, Toast } from '@/types';
import { defaultDevices, defaultSettings, defaultChallenges, defaultLeaderboard } from '@/lib/data';

interface AppState {
  user: User | null;
  devices: Device[];
  settings: UserSettings;
  challenges: Challenge[];
  leaderboard: LeaderboardEntry[];
  toasts: Toast[];
  dashPeriod: string;
  analyticsPeriod: string;
  onboarded: boolean;

  setUser: (user: User | null) => void;
  updateDevice: (id: number, updates: Partial<Device>) => void;
  toggleDevice: (id: number) => void;
  lockDevice: (id: number) => void;
  setDeviceLimit: (id: number, limit: number) => void;
  setSettings: (settings: Partial<UserSettings>) => void;
  toggleChallenge: (id: number) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  setDashPeriod: (period: string) => void;
  setAnalyticsPeriod: (period: string) => void;
  setOnboarded: (v: boolean) => void;
  tickDevices: () => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      devices: defaultDevices(),
      settings: defaultSettings(),
      challenges: defaultChallenges(),
      leaderboard: defaultLeaderboard(),
      toasts: [],
      dashPeriod: 'week',
      analyticsPeriod: 'week',
      onboarded: false,

      setUser: (user) => set({ user }),

      updateDevice: (id, updates) =>
        set((s) => ({ devices: s.devices.map((d) => (d.id === id ? { ...d, ...updates } : d)) })),

      toggleDevice: (id) =>
        set((s) => ({
          devices: s.devices.map((d) =>
            d.id === id && !d.locked
              ? { ...d, on: !d.on, usage: !d.on ? parseFloat((Math.random() * 2 + 0.3).toFixed(1)) : 0 }
              : d
          ),
        })),

      lockDevice: (id) =>
        set((s) => ({ devices: s.devices.map((d) => (d.id === id ? { ...d, locked: !d.locked } : d)) })),

      setDeviceLimit: (id, limit) =>
        set((s) => ({ devices: s.devices.map((d) => (d.id === id ? { ...d, limit } : d)) })),

      setSettings: (updates) =>
        set((s) => ({ settings: { ...s.settings, ...updates } })),

      toggleChallenge: (id) =>
        set((s) => ({
          challenges: s.challenges.map((c) => (c.id === id ? { ...c, joined: !c.joined } : c)),
        })),

      addToast: (toast) => {
        const id = Math.random().toString(36).slice(2);
        set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }));
        setTimeout(() => get().removeToast(id), 3500);
      },

      removeToast: (id) =>
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      setDashPeriod: (period) => set({ dashPeriod: period }),
      setAnalyticsPeriod: (period) => set({ analyticsPeriod: period }),
      setOnboarded: (v) => set({ onboarded: v }),

      tickDevices: () =>
        set((s) => ({
          devices: s.devices.map((d) =>
            d.on ? { ...d, usage: Math.max(0.05, parseFloat((d.usage + (Math.random() - 0.5) * 0.1).toFixed(2))) } : d
          ),
        })),

      logout: () => set({ user: null, onboarded: false }),
    }),
    {
      name: 'cleaen-storage',
      partialize: (s) => ({ user: s.user, devices: s.devices, settings: s.settings, onboarded: s.onboarded }),
    }
  )
);
