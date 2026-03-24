export enum OrderType {
    MARKETPLACE = 'MARKETPLACE',
    AUCTION = 'AUCTION',
    CROWDSHIPPING = 'CROWDSHIPPING',
    P2P_EXCHANGE = 'P2P_EXCHANGE',
  }

  export enum OrderStatus {
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    PROCESSING = 'PROCESSING',
    READY_FOR_PICKUP = 'READY_FOR_PICKUP',
    IN_TRANSIT = 'IN_TRANSIT',
    DELIVERED = 'DELIVERED',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    REFUNDED = 'REFUNDED',
    DISPUTED = 'DISPUTED',
  }

  export interface Order {
    id: string;
    buyerId: string;
    sellerId: string;
    listingId?: string;
    type: OrderType;
    status: OrderStatus;
    totalAmount: number;
    currency: string;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
  }
  