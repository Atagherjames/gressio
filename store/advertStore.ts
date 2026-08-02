import { create } from 'zustand';

import type { AdvertType, PlacementLevel, AdvertState } from '@/types/advert';

const initialState = {
  advertType: '24h' as AdvertType,
  headline: '',
  shortDesc: '',
  longDesc: '',
  productPrice: '',
  uploadedFileName: '',
  mediaUrl: '',

  selectedState: '',
  selectedCountry: 'NIGERIA',
  placementLevel: 'Faculty' as PlacementLevel,
  selectedSchool: '',
  selectedFaculty: '',
  selectedDept: '',
  selectedLevel: '',

  startDate: '',
  endDate: '',
  totalBudget: '',
  optimizationOption: '',
};

export const useAdvertStore = create<AdvertState>((set) => ({
  ...initialState,

  setAdvertData: (data) => set((state) => ({ ...state, ...data })),

  resetAdvertData: () => set(initialState),
}));
