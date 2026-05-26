import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { AvailabilitySlot } from '../../types/meetings';

interface AvailabilitySlotFormProps {
  selectedDate: string;
  onSubmit: (slot: Omit<AvailabilitySlot, 'id' | 'userId'>) => void;
  onCancel: () => void;
  initialValues?: Partial<AvailabilitySlot>;
  submitLabel?: string;
}

export const AvailabilitySlotForm: React.FC<AvailabilitySlotFormProps> = ({
  selectedDate,
  onSubmit,
  onCancel,
  initialValues,
  submitLabel = 'Add Slot',
}) => {
  const [startTime, setStartTime] = useState(initialValues?.startTime ?? '09:00');
  const [endTime, setEndTime] = useState(initialValues?.endTime ?? '10:00');
  const [label, setLabel] = useState(initialValues?.label ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ date: selectedDate, startTime, endTime, label: label || undefined });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-sm text-gray-600">
        Date: <span className="font-medium text-gray-900">{selectedDate}</span>
      </p>
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Start time"
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          required
          fullWidth
        />
        <Input
          label="End time"
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          required
          fullWidth
        />
      </div>
      <Input
        label="Label (optional)"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder="e.g. Office hours"
        fullWidth
      />
      <div className="flex gap-2 justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
};
