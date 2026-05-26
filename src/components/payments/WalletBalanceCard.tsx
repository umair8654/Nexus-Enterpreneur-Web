import React from 'react';
import { Wallet, TrendingUp } from 'lucide-react';
import { Card, CardBody } from '../ui/Card';
import { usePayments } from '../../context/PaymentsContext';

export const WalletBalanceCard: React.FC = () => {
  const { wallet } = usePayments();

  return (
    <Card className="bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
      <CardBody>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-primary-100 text-sm font-medium flex items-center gap-2">
              <Wallet size={18} /> Wallet Balance
            </p>
            <p className="text-3xl font-bold mt-2">
              {wallet.currency}{' '}
              {wallet.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
            <p className="text-primary-200 text-sm mt-2 flex items-center gap-1">
              <TrendingUp size={14} /> Simulated account — no real funds
            </p>
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
