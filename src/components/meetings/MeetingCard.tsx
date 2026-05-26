import React from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import { Card, CardBody } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ConfirmedMeeting } from '../../types/meetings';
import { format, parseISO } from 'date-fns';

interface MeetingCardProps {
  meeting: ConfirmedMeeting;
  compact?: boolean;
}

export const MeetingCard: React.FC<MeetingCardProps> = ({ meeting, compact = false }) => {
  const formattedDate = format(parseISO(meeting.date), 'MMM d, yyyy');

  return (
    <Card className={compact ? '' : 'hover:shadow-lg transition-shadow'}>
      <CardBody className={compact ? 'py-3' : ''}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="font-medium text-gray-900 truncate">{meeting.title}</h3>
            <div className="mt-2 space-y-1 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-primary-600 shrink-0" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-primary-600 shrink-0" />
                <span>
                  {meeting.startTime} – {meeting.endTime}
                </span>
              </div>
              {!compact && (
                <div className="flex items-center gap-2">
                  <Users size={14} className="text-primary-600 shrink-0" />
                  <span className="truncate">{meeting.participantNames.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
          <Badge variant="success" size="sm">
            {meeting.status}
          </Badge>
        </div>
      </CardBody>
    </Card>
  );
};
