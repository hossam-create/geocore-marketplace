export enum ListingStatus {
    DRAFT = 'DRAFT',
    ACTIVE = 'ACTIVE',
    PAUSED = 'PAUSED',
    SOLD = 'SOLD',
    EXPIRED = 'EXPIRED',
    REMOVED = 'REMOVED',
  }

  export enum ListingCondition {
    NEW = 'NEW',
    LIKE_NEW = 'LIKE_NEW',
    GOOD = 'GOOD',
    FAIR = 'FAIR',
    PARTS_ONLY = 'PARTS_ONLY',
  }

  export enum ListingType {
    FIXED_PRICE = 'FIXED_PRICE',
    AUCTION = 'AUCTION',
    NEGOTIABLE = 'NEGOTIABLE',
    FREE = 'FREE',
  }

  export interface ListingImage {
    id: string;
    url: string;
    altText?: string;
    isPrimary: boolean;
    sortOrder: number;
  }

  export interface Listing {
    id: string;
    sellerId: string;
    categoryId?: string;
    title: string;
    description: string;
    price: number;
    currency: string;
    condition: ListingCondition;
    type: ListingType;
    status: ListingStatus;
    country: string;
    city: string;
    viewCount: number;
    featured: boolean;
    images: ListingImage[];
    createdAt: Date;
    updatedAt: Date;
  }

  export interface CreateListingDto {
    title: string;
    description: string;
    price: number;
    currency: string;
    condition: ListingCondition;
    type: ListingType;
    categoryId?: string;
    country: string;
    city: string;
  }

  export interface ListingsQuery {
    page?: number;
    perPage?: number;
    category?: string;
    country?: string;
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    condition?: ListingCondition;
    type?: ListingType;
    sort?: 'newest' | 'oldest' | 'price_asc' | 'price_desc';
    q?: string;
  }
  