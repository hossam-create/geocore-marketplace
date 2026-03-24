export enum AuctionStatus {
    UPCOMING = 'UPCOMING',
    LIVE = 'LIVE',
    ENDED = 'ENDED',
    CANCELLED = 'CANCELLED',
    SETTLED = 'SETTLED',
  }

  export interface Auction {
    id: string;
    listingId: string;
    startPrice: number;
    currentPrice: number;
    reservePrice?: number;
    buyNowPrice?: number;
    bidCount: number;
    winnerId?: string;
    status: AuctionStatus;
    startsAt: Date;
    endsAt: Date;
  }

  export interface Bid {
    id: string;
    auctionId: string;
    bidderId: string;
    amount: number;
    isWinning: boolean;
    createdAt: Date;
  }
  