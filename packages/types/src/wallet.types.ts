export enum WalletTransactionType {
    DEPOSIT = 'DEPOSIT',
    WITHDRAWAL = 'WITHDRAWAL',
    PAYMENT = 'PAYMENT',
    REFUND = 'REFUND',
    ESCROW_HOLD = 'ESCROW_HOLD',
    ESCROW_RELEASE = 'ESCROW_RELEASE',
    COMMISSION = 'COMMISSION',
    BONUS = 'BONUS',
  }

  export enum EscrowStatus {
    HOLDING = 'HOLDING',
    RELEASED_TO_SELLER = 'RELEASED_TO_SELLER',
    REFUNDED_TO_BUYER = 'REFUNDED_TO_BUYER',
    DISPUTED = 'DISPUTED',
  }

  export interface Wallet {
    id: string;
    userId: string;
    balance: number;
    currency: string;
  }

  export interface WalletTransaction {
    id: string;
    walletId: string;
    type: WalletTransactionType;
    amount: number;
    balanceAfter: number;
    referenceId?: string;
    description?: string;
    createdAt: Date;
  }
  