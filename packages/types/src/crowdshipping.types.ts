export enum TripStatus {
    OPEN = 'OPEN',
    FULL = 'FULL',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
  }

  export enum ShippingRequestStatus {
    OPEN = 'OPEN',
    MATCHED = 'MATCHED',
    IN_TRANSIT = 'IN_TRANSIT',
    DELIVERED = 'DELIVERED',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    DISPUTED = 'DISPUTED',
  }

  export interface Trip {
    id: string;
    travelerId: string;
    fromCountry: string;
    toCountry: string;
    fromCity?: string;
    toCity?: string;
    departureDate: Date;
    arrivalDate: Date;
    maxWeightKg: number;
    serviceFeeMin: number;
    status: TripStatus;
    notes?: string;
    createdAt: Date;
  }

  export interface ShippingRequest {
    id: string;
    requesterId: string;
    tripId?: string;
    itemName: string;
    itemUrl?: string;
    fromCountry: string;
    toCountry: string;
    maxPrice: number;
    currency: string;
    rewardAmount: number;
    status: ShippingRequestStatus;
    description?: string;
    createdAt: Date;
  }

  export interface CreateTripDto {
    fromCountry: string;
    toCountry: string;
    fromCity?: string;
    toCity?: string;
    departureDate: string;
    arrivalDate: string;
    maxWeightKg: number;
    serviceFeeMin: number;
    notes?: string;
  }

  export interface CreateShippingRequestDto {
    itemName: string;
    itemUrl?: string;
    fromCountry: string;
    toCountry: string;
    maxPrice: number;
    currency: string;
    rewardAmount: number;
    description?: string;
  }
  