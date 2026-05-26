import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { usePayments } from '../../context/PaymentsContext';
import toast from 'react-hot-toast';

export type PaymentAction = 'deposit' | 'withdraw' | 'transfer';

interface PaymentActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  action: PaymentAction;
}

export const PaymentActionModal: React.FC<PaymentActionModalProps> = ({
  isOpen,
  onClose,
  action,
}) => {
  const { deposit, withdraw, transfer } = usePayments();
  const [amount, setAmount] = useState('');
  const [receiver, setReceiver] = useState('');
  const [loading, setLoading] = useState(false);

  const titles: Record<PaymentAction, string> = {
    deposit: 'Deposit Funds',
    withdraw: 'Withdraw Funds',
    transfer: 'Transfer to Entrepreneur',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (isNaN(num) || num <= 0) {
      toast.error('Enter a valid amount');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));

    if (action === 'deposit') {
      deposit(num);
      toast.success(`Deposited $${num.toLocaleString()}`);
    } else if (action === 'withdraw') {
      const ok = withdraw(num);
      if (ok) toast.success(`Withdrew $${num.toLocaleString()}`);
      else toast.error('Insufficient balance');
    } else {
      if (!receiver.trim()) {
        toast.error('Enter recipient name');
        setLoading(false);
        return;
      }
      const ok = transfer(num, receiver);
      if (ok) toast.success(`Transferred $${num.toLocaleString()} to ${receiver}`);
      else toast.error('Insufficient balance');
    }
    setLoading(false);
    setAmount('');
    setReceiver('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={titles[action]}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Amount (USD)"
          type="number"
          min="1"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          fullWidth
        />
        {action === 'transfer' && (
          <Input
            label="Entrepreneur / Startup"
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            placeholder="e.g. Sarah Chen / TechWave"
            required
            fullWidth
          />
        )}
        <p className="text-xs text-gray-500">
          This is a simulated payment flow. No real transactions occur.
        </p>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={loading}>
            Confirm
          </Button>
        </div>
      </form>
    </Modal>
  );
};
