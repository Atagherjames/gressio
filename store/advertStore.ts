import { create } from 'zustand';

export type AdvertType = '24h' | 'campaign';
export type PlacementLevel = 'School' | 'Faculty' | 'Dept.' | 'Level';

interface AdvertState {
  // Step 1: Create
  advertType: AdvertType;
  headline: string;
  shortDesc: string;
  longDesc: string;
  productPrice: string;
  uploadedFileName: string;
  mediaUrl: string;

  // Step 2: Audience
  selectedState: string;
  selectedCountry: string;
  placementLevel: PlacementLevel;
  selectedSchool: string;
  selectedFaculty: string;
  selectedDept: string;
  selectedLevel: string;

  // Step 3: Budget
  startDate: string;
  endDate: string;
  totalBudget: string;
  optimizationOption: string;

  // Setters
  setAdvertData: (data: Partial<AdvertState>) => void;
  resetAdvertData: () => void;
}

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
