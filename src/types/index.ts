// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'creator' | 'brand' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

// Creator Types
export interface Creator {
  id: string;
  userId: string;
  stageName: string;
  bio: string;
  niche: string[];
  followers: number;
  engagement: number;
  videoUrl?: string;
  licenseAgreed: boolean;
  verified: boolean;
  royaltyPercentage: number;
  cloneStatus: 'pending' | 'training' | 'ready';
  createdAt: Date;
  updatedAt: Date;
}

// Brand Types
export interface Brand {
  id: string;
  userId: string;
  companyName: string;
  industry: string;
  website?: string;
  description: string;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Campaign Types
export interface Campaign {
  id: string;
  brandId: string;
  name: string;
  objective: 'awareness' | 'conversion' | 'engagement';
  budget: number;
  status: 'draft' | 'active' | 'completed' | 'cancelled';
  targetAudience: {
    age: string;
    interests: string[];
    location: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Ad Types
export interface Ad {
  id: string;
  campaignId: string;
  creatorId: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  status: 'generating' | 'ready' | 'live' | 'completed';
  performance: {
    views: number;
    clicks: number;
    conversions: number;
    ctr: number;
    cpa: number;
    roas: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Royalty Types
export interface Royalty {
  id: string;
  creatorId: string;
  adId: string;
  amount: number;
  percentage: number;
  status: 'pending' | 'paid';
  paidAt?: Date;
  createdAt: Date;
}

// Package Types
export interface AdPackage {
  id: string;
  name: string;
  price: number;
  variantCount: number;
  deliveryTime: number; // hours
  features: string[];
}

// AI Training Data Types
export interface CreatorDNA {
  creatorId: string;
  voiceProfile: {
    pitch: number;
    speed: number;
    tone: string;
  };
  facialExpressions: {
    smile: number;
    eyeContact: number;
    gestures: string[];
  };
  linguisticProfile: {
    vocabulary: string[];
    slang: string[];
    humor: string[];
  };
  cameraStyle: {
    angles: string[];
    movement: string;
  };
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Form Types
export interface CreatorOnboardingForm {
  stageName: string;
  bio: string;
  niche: string[];
  licenseAgreed: boolean;
  videoFile?: File;
}

export interface BrandCampaignForm {
  name: string;
  objective: string;
  budget: number;
  targetAudience: {
    age: string;
    interests: string[];
    location: string;
  };
  productInfo: string;
  goals: string;
}

export interface AdGenerationRequest {
  campaignId: string;
  creatorIds: string[];
  packageId: string;
  customInstructions?: string;
}
