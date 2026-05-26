import React, { useState } from 'react';
import { ArrowDownToLine, ArrowUpFromLine, Send } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { WalletBalanceCard } from '../../components/payments/WalletBalanceCard';
import { TransactionTable } from '../../components/payments/TransactionTable';
import {
  PaymentActionModal,
  PaymentAction,
} from '../../components/payments/PaymentActionModal';
import { usePayments } from '../../context/PaymentsContext';
import { useAuth } from '../../context/AuthContext';

export const PaymentsPage: React.FC = () => {
  const { transactions } = usePayments();
  const { user } = useAuth();
  const [modalAction, setModalAction] = useState<PaymentAction | null>(null);

  const isInvestor = user?.role === 'investor';

  return (
    <div className="space-y-6 animate-fade-in" data-tour="payments">
      <PageHeader
        title="Payments"
        description="Manage wallet, transfers, and transaction history"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <WalletBalanceCard />
          <Card>
            <CardBody className="space-y-2">
              <Button
                fullWidth
                leftIcon={<ArrowDownToLine size={18} />}
                onClick={() => setModalAction('deposit')}
              >
                Deposit
              </Button>
              <Button
                fullWidth
                variant="outline"
                leftIcon={<ArrowUpFromLine size={18} />}
                onClick={() => setModalAction('withdraw')}
              >
                Withdraw
              </Button>
              {isInvestor && (
                <Button
                  fullWidth
                  variant="secondary"
                  leftIcon={<Send size={18} />}
                  onClick={() => setModalAction('transfer')}
                >
                  Fund Entrepreneur
                </Button>
              )}
            </CardBody>
          </Card>
        </div>

        <Card className="lg:col-span-2">
          <CardHeader>
            <h2 className="text-lg font-medium text-gray-900">Transaction History</h2>
          </CardHeader>
          <CardBody className="p-0 sm:p-0">
            <TransactionTable transactions={transactions} />
          </CardBody>
        </Card>
      </div>

      {modalAction && (
        <PaymentActionModal
          isOpen={!!modalAction}
          action={modalAction}
          onClose={() => setModalAction(null)}
        />
      )}
    </div>
  );
};
