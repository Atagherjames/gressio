export type AdPlacement = 'STORY_24H' | 'SPONSORED_GRID' | 'BANNER' | 'NEWS_NATIVE';
export type AdStatus = 'DRAFT' | 'PENDING' | 'ACTIVE' | 'PAUSED' | 'EXPIRED' | 'REJECTED';

export interface AdCampaign {
  id: string;
  title: string;
  description?: string;
  advertiserName: string;
  advertiserLogo?: string;
  userId: string;
  placement: AdPlacement;
  status: AdStatus;
  mediaUrl: string;
  thumbnailUrl?: string;
  productPrice?: string;
  ctaText: string;
  ctaActionUrl?: string;
  durationHours: number;
  createdAt: string;
  startsAt: string;
  expiresAt: string;
  targetUniversities: string[];
  targetFaculties: string[];
  targetUserTypes: string[];
  impressionsCount: number;
  clicksCount: number;
  swipeUpsCount: number;
  user?: {
    username: string;
    profileImage?: string;
    university?: string;
  };
}

export interface CreateAdPayload {
  title: string;
  description?: string;
  advertiserName: string;
  advertiserLogo?: string;
  placement?: AdPlacement;
  mediaUrl: string;
  thumbnailUrl?: string;
  productPrice?: string;
  ctaText?: string;
  ctaActionUrl?: string;
  durationHours?: number;
  targetUniversities?: string[];
  targetFaculties?: string[];
  targetUserTypes?: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  summary?: string;
  content: string;
  coverImageUrl?: string;
  category: string;
  isSponsored: boolean;
  targetUniversities: string[];
  targetFaculties: string[];
  viewsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateNewsPayload {
  title: string;
  summary?: string;
  content: string;
  coverImageUrl?: string;
  category?: string;
  isSponsored?: boolean;
  targetUniversities?: string[];
  targetFaculties?: string[];
}

export type AdvertType = '24h' | 'campaign';
export type PlacementLevel = 'School' | 'Faculty' | 'Dept.' | 'Level';

export interface AdvertState {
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
