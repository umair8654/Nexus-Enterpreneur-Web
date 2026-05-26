import React from 'react';
import { Badge } from '../ui/Badge';
import { Transaction } from '../../types/payments';
import { format } from 'date-fns';

interface TransactionTableProps {
  transactions: Transaction[];
}

export const TransactionTable: React.FC<TransactionTableProps> = ({ transactions }) => {
  if (transactions.length === 0) {
    return (
      <p className="text-center py-8 text-gray-500 text-sm">No transactions yet</p>
    );
  }

  const statusVariant = (status: Transaction['status']) => {
    if (status === 'completed') return 'success';
    if (status === 'pending') return 'warning';
    return 'error';
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Amount
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Sender
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Receiver
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Date
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {transactions.map((tx) => (
            <tr key={tx.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">
                ${tx.amount.toLocaleString()}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600">{tx.sender}</td>
              <td className="px-4 py-3 text-sm text-gray-600">{tx.receiver}</td>
              <td className="px-4 py-3">
                <Badge variant={statusVariant(tx.status)} size="sm">
                  {tx.status}
                </Badge>
              </td>
              <td className="px-4 py-3 text-sm text-gray-500 whitespace-nowrap">
                {format(new Date(tx.date), 'MMM d, yyyy HH:mm')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
