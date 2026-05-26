import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { Plus, Trash2, Edit2, Send } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/ui/PageHeader';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { AvailabilitySlotForm } from '../../components/meetings/AvailabilitySlotForm';
import { MeetingRequestCard } from '../../components/meetings/MeetingRequestCard';
import { MeetingScheduleModal } from '../../components/meetings/MeetingScheduleModal';
import { useMeetings } from '../../context/MeetingsContext';
import { useAuth } from '../../context/AuthContext';
import { AvailabilitySlot } from '../../types/meetings';

type CalendarValue = Date | Date[] | null;

export const CalendarPage: React.FC = () => {
  const { user } = useAuth();
  const {
    availabilitySlots,
    meetingRequests,
    addAvailabilitySlot,
    updateAvailabilitySlot,
    removeAvailabilitySlot,
    respondToMeetingRequest,
  } = useMeetings();

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showSlotModal, setShowSlotModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [editingSlot, setEditingSlot] = useState<AvailabilitySlot | null>(null);

  const dateStr = format(selectedDate, 'yyyy-MM-dd');
  const slotsForDate = availabilitySlots.filter((s) => s.date === dateStr);
  const myRequests = meetingRequests.filter(
    (r) => r.fromUserId === user?.id || r.toUserId === user?.id
  );
  const incomingPending = meetingRequests.filter(
    (r) => r.toUserId === user?.id && r.status === 'pending'
  );

  const handleCalendarChange = (value: CalendarValue) => {
    if (value instanceof Date) setSelectedDate(value);
  };

  const tileClassName = ({ date }: { date: Date }) => {
    const d = format(date, 'yyyy-MM-dd');
    const hasSlot = availabilitySlots.some((s) => s.date === d);
    const hasMeeting = meetingRequests.some((r) => r.date === d);
    if (hasSlot || hasMeeting) return 'nexus-calendar-has-event';
    return null;
  };

  return (
    <div className="space-y-6 animate-fade-in" data-tour="calendar-page">
      <PageHeader
        title="Meeting Calendar"
        description="Manage availability, send requests, and confirm meetings"
        actions={
          <>
            <Button
              variant="outline"
              leftIcon={<Plus size={18} />}
              onClick={() => {
                setEditingSlot(null);
                setShowSlotModal(true);
              }}
            >
              Add Availability
            </Button>
            <Button leftIcon={<Send size={18} />} onClick={() => setShowRequestModal(true)}>
              Request Meeting
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardBody>
            <Calendar
              onChange={handleCalendarChange}
              value={selectedDate}
              tileClassName={tileClassName}
              className="nexus-calendar w-full border-0"
            />
          </CardBody>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <h2 className="text-lg font-medium text-gray-900">
                Availability — {format(selectedDate, 'MMMM d, yyyy')}
              </h2>
            </CardHeader>
            <CardBody>
              {slotsForDate.length > 0 ? (
                <ul className="space-y-3">
                  {slotsForDate.map((slot) => (
                    <li
                      key={slot.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-gray-900">
                          {slot.startTime} – {slot.endTime}
                        </p>
                        {slot.label && <p className="text-sm text-gray-500">{slot.label}</p>}
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label="Edit slot"
                          onClick={() => {
                            setEditingSlot(slot);
                            setShowSlotModal(true);
                          }}
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-error-600"
                          aria-label="Remove slot"
                          onClick={() => {
                            removeAvailabilitySlot(slot.id);
                            toast.success('Slot removed');
                          }}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  icon={<Plus size={24} />}
                  title="No availability slots"
                  description="Add time slots when you're free for meetings"
                  actionLabel="Add Slot"
                  onAction={() => setShowSlotModal(true)}
                />
              )}
            </CardBody>
          </Card>

          <Card>
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">Meeting Requests</h2>
              {incomingPending.length > 0 && (
                <span className="text-sm text-warning-700 font-medium">
                  {incomingPending.length} pending
                </span>
              )}
            </CardHeader>
            <CardBody>
              {myRequests.length > 0 ? (
                <div className="space-y-4">
                  {myRequests.map((req) => (
                    <MeetingRequestCard
                      key={req.id}
                      request={req}
                      onRespond={(id, status) => {
                        respondToMeetingRequest(id, status);
                        toast.success(status === 'accepted' ? 'Meeting confirmed' : 'Request declined');
                      }}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={<Send size={24} />}
                  title="No meeting requests"
                  description="Send a request to schedule with a partner"
                  actionLabel="Request Meeting"
                  onAction={() => setShowRequestModal(true)}
                />
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      <Modal
        isOpen={showSlotModal}
        onClose={() => {
          setShowSlotModal(false);
          setEditingSlot(null);
        }}
        title={editingSlot ? 'Edit Availability' : 'Add Availability'}
      >
        <AvailabilitySlotForm
          selectedDate={editingSlot?.date ?? dateStr}
          initialValues={editingSlot ?? undefined}
          submitLabel={editingSlot ? 'Save Changes' : 'Add Slot'}
          onCancel={() => {
            setShowSlotModal(false);
            setEditingSlot(null);
          }}
          onSubmit={(slot) => {
            if (editingSlot) {
              updateAvailabilitySlot(editingSlot.id, slot);
              toast.success('Slot updated');
            } else {
              addAvailabilitySlot(slot);
              toast.success('Availability added');
            }
            setShowSlotModal(false);
            setEditingSlot(null);
          }}
        />
      </Modal>

      <MeetingScheduleModal
        isOpen={showRequestModal}
        onClose={() => setShowRequestModal(false)}
        selectedDate={dateStr}
      />
    </div>
  );
};
