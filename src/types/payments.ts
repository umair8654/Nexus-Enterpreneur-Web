export type TransactionStatus = 'completed' | 'pending' | 'failed';
export type TransactionType = 'deposit' | 'withdraw' | 'transfer';

export interface Transaction {
  id: string;
  amount: number;
  sender: string;
  receiver: string;
  status: TransactionStatus;
  type: TransactionType;
  date: string;
}

export interface WalletState {
  balance: number;
  currency: string;
}
