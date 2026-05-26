import React from 'react';
import { Calendar, Clock, Check, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { MeetingRequest } from '../../types/meetings';
import { useAuth } from '../../context/AuthContext';
import { format, parseISO } from 'date-fns';

interface MeetingRequestCardProps {
  request: MeetingRequest;
  onRespond: (id: string, status: 'accepted' | 'declined') => void;
}

export const MeetingRequestCard: React.FC<MeetingRequestCardProps> = ({
  request,
  onRespond,
}) => {
  const { user } = useAuth();
  const isIncoming = request.toUserId === user?.id;
  const formattedDate = format(parseISO(request.date), 'MMM d, yyyy');

  const statusVariant =
    request.status === 'accepted'
      ? 'success'
      : request.status === 'declined'
        ? 'error'
        : 'warning';

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-medium text-gray-900">{request.title}</h3>
            <Badge variant={statusVariant} size="sm">
              {request.status}
            </Badge>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            {isIncoming ? `From ${request.fromUserName}` : `To ${request.toUserName}`}
          </p>
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar size={14} /> {formattedDate}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {request.startTime} – {request.endTime}
            </span>
          </div>
          {request.message && (
            <p className="mt-2 text-sm text-gray-600 italic">&ldquo;{request.message}&rdquo;</p>
          )}
        </div>
        {isIncoming && request.status === 'pending' && (
          <div className="flex gap-2 shrink-0">
            <Button
              size="sm"
              variant="success"
              leftIcon={<Check size={16} />}
              onClick={() => onRespond(request.id, 'accepted')}
            >
              Accept
            </Button>
            <Button
              size="sm"
              variant="outline"
              leftIcon={<X size={16} />}
              onClick={() => onRespond(request.id, 'declined')}
            >
              Decline
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
