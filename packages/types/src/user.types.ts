export enum UserRole {
    BUYER = 'BUYER',
    SELLER = 'SELLER',
    TRAVELER = 'TRAVELER',
    ADMIN = 'ADMIN',
    MODERATOR = 'MODERATOR',
    SUPPORT = 'SUPPORT',
  }

  export enum UserStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    SUSPENDED = 'SUSPENDED',
    PENDING_VERIFICATION = 'PENDING_VERIFICATION',
    BANNED = 'BANNED',
  }

  export enum KYCStatus {
    NOT_STARTED = 'NOT_STARTED',
    PENDING = 'PENDING',
    UNDER_REVIEW = 'UNDER_REVIEW',
    APPROVED = 'APPROVED',
    REJECTED = 'REJECTED',
    EXPIRED = 'EXPIRED',
  }

  export interface UserProfile {
    id: string;
    email: string;
    phone?: string;
    role: UserRole;
    status: UserStatus;
    kycStatus: KYCStatus;
    firstName: string;
    lastName: string;
    displayName?: string;
    avatar?: string;
    country?: string;
    city?: string;
    language: string;
    rating: number;
    reviewCount: number;
    isVerified: boolean;
    createdAt: Date;
  }

  export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  }
  