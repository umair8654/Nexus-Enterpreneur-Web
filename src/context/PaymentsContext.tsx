import React, { createContext, useContext, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Transaction, WalletState } from '../types/payments';

interface PaymentsContextType {
  wallet: WalletState;
  transactions: Transaction[];
  deposit: (amount: number) => void;
  withdraw: (amount: number) => boolean;
  transfer: (amount: number, receiverName: string) => boolean;
}

const PaymentsContext = createContext<PaymentsContextType | undefined>(undefined);

const WALLET_KEY = 'nexus_wallet';
const TX_KEY = 'nexus_transactions';

const seedTransactions: Transaction[] = [
  {
    id: 'tx1',
    amount: 50000,
    sender: 'Michael Rodriguez',
    receiver: 'Sarah Chen / TechWave',
    status: 'completed',
    type: 'transfer',
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'tx2',
    amount: 10000,
    sender: 'Michael Rodriguez',
    receiver: 'Wallet',
    status: 'completed',
    type: 'deposit',
    date: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
];

export const PaymentsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [wallet, setWallet] = useLocalStorage<WalletState>(WALLET_KEY, {
    balance: 125000,
    currency: 'USD',
  });
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(TX_KEY, seedTransactions);

  const addTransaction = useCallback(
    (tx: Omit<Transaction, 'id' | 'date'>) => {
      const newTx: Transaction = {
        ...tx,
        id: `tx-${Date.now()}`,
        date: new Date().toISOString(),
      };
      setTransactions((prev) => [newTx, ...prev]);
    },
    [setTransactions]
  );

  const deposit = useCallback(
    (amount: number) => {
      if (amount <= 0) return;
      setWallet((w) => ({ ...w, balance: w.balance + amount }));
      addTransaction({
        amount,
        sender: user?.name ?? 'You',
        receiver: 'Wallet',
        status: 'completed',
        type: 'deposit',
      });
    },
    [user, setWallet, addTransaction]
  );

  const withdraw = useCallback(
    (amount: number) => {
      if (amount <= 0 || amount > wallet.balance) return false;
      setWallet((w) => ({ ...w, balance: w.balance - amount }));
      addTransaction({
        amount,
        sender: 'Wallet',
        receiver: user?.name ?? 'You',
        status: 'completed',
        type: 'withdraw',
      });
      return true;
    },
    [wallet.balance, user, setWallet, addTransaction]
  );

  const transfer = useCallback(
    (amount: number, receiverName: string) => {
      if (amount <= 0 || amount > wallet.balance) return false;
      setWallet((w) => ({ ...w, balance: w.balance - amount }));
      addTransaction({
        amount,
        sender: user?.name ?? 'Investor',
        receiver: receiverName,
        status: 'completed',
        type: 'transfer',
      });
      return true;
    },
    [wallet.balance, user, setWallet, addTransaction]
  );

  return (
    <PaymentsContext.Provider value={{ wallet, transactions, deposit, withdraw, transfer }}>
      {children}
    </PaymentsContext.Provider>
  );
};

export const usePayments = (): PaymentsContextType => {
  const ctx = useContext(PaymentsContext);
  if (!ctx) throw new Error('usePayments must be used within PaymentsProvider');
  return ctx;
};
