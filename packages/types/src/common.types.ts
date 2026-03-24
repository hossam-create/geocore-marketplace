export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
      page: number;
      perPage: number;
      total: number;
      totalPages: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  }

  export interface ApiResponse<T = null> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
  }

  export type Currency = 'AED' | 'SAR' | 'KWD' | 'QAR' | 'BHD' | 'OMR' | 'USD' | 'EUR' | 'GBP';

  export type Country = 'AE' | 'SA' | 'KW' | 'QA' | 'BH' | 'OM' | 'EG' | 'JO';

  export interface GeoLocation {
    lat: number;
    lng: number;
    country: Country;
    city: string;
    address?: string;
  }
  