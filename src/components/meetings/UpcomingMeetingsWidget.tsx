import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import { MeetingCard } from './MeetingCard';
import { useMeetings } from '../../context/MeetingsContext';

export const UpcomingMeetingsWidget: React.FC = () => {
  const { getUpcomingMeetings } = useMeetings();
  const meetings = getUpcomingMeetings().slice(0, 3);

  return (
    <Card>
      <CardHeader className="flex justify-between items-center py-3">
        <h2 className="text-lg font-medium text-gray-900">Upcoming Meetings</h2>
        <Link to="/calendar" className="text-sm font-medium text-primary-600 hover:text-primary-500">
          View calendar
        </Link>
      </CardHeader>
      <CardBody className="pt-0">
        {meetings.length > 0 ? (
          <div className="space-y-3">
            {meetings.map((m) => (
              <MeetingCard key={m.id} meeting={m} compact />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Calendar size={24} />}
            title="No upcoming meetings"
            description="Schedule a meeting from the calendar page"
            actionLabel="Open Calendar"
            onAction={() => {
              window.location.href = '/calendar';
            }}
          />
        )}
      </CardBody>
    </Card>
  );
};
