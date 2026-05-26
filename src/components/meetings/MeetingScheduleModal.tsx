import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useMeetings } from '../../context/MeetingsContext';
import toast from 'react-hot-toast';

interface MeetingScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: string;
}

export const MeetingScheduleModal: React.FC<MeetingScheduleModalProps> = ({
  isOpen,
  onClose,
  selectedDate,
}) => {
  const { sendMeetingRequest } = useMeetings();
  const [title, setTitle] = useState('');
  const [toUserName, setToUserName] = useState('');
  const [toUserId, setToUserId] = useState('partner-1');
  const [startTime, setStartTime] = useState('14:00');
  const [endTime, setEndTime] = useState('15:00');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMeetingRequest({
      toUserId,
      toUserName,
      date: selectedDate,
      startTime,
      endTime,
      title,
      message,
    });
    toast.success('Meeting request sent');
    onClose();
    setTitle('');
    setMessage('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Send Meeting Request" size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Meeting title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          fullWidth
        />
        <Input
          label="Recipient name"
          value={toUserName}
          onChange={(e) => setToUserName(e.target.value)}
          placeholder="e.g. Michael Rodriguez"
          required
          fullWidth
        />
        <input type="hidden" value={toUserId} />
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Start"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
            fullWidth
          />
          <Input
            label="End"
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
            fullWidth
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder="Brief agenda or notes..."
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Send Request</Button>
        </div>
      </form>
    </Modal>
  );
};
