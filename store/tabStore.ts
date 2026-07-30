import type { TabStore } from '@/types/ui';
import { create } from 'zustand';


export const useTabStore = create<TabStore>((set) => ({
  activeTab: 'index',
  setActiveTab: (tab) => set({ activeTab: tab }),
}));
