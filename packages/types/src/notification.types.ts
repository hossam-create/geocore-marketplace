export enum NotificationType {
    BID_PLACED = 'BID_PLACED',
    BID_OUTBID = 'BID_OUTBID',
    AUCTION_WON = 'AUCTION_WON',
    AUCTION_ENDED = 'AUCTION_ENDED',
    ORDER_CONFIRMED = 'ORDER_CONFIRMED',
    ORDER_SHIPPED = 'ORDER_SHIPPED',
    ORDER_DELIVERED = 'ORDER_DELIVERED',
    PAYMENT_RECEIVED = 'PAYMENT_RECEIVED',
    MESSAGE_RECEIVED = 'MESSAGE_RECEIVED',
    TRIP_MATCHED = 'TRIP_MATCHED',
    SHIPPING_OFFER = 'SHIPPING_OFFER',
    REVIEW_RECEIVED = 'REVIEW_RECEIVED',
    KYC_APPROVED = 'KYC_APPROVED',
    KYC_REJECTED = 'KYC_REJECTED',
    SYSTEM = 'SYSTEM',
  }

  export interface Notification {
    id: string;
    userId: string;
    type: NotificationType;
    title: string;
    body: string;
    data?: Record<string, unknown>;
    readAt?: Date;
    createdAt: Date;
  }
  