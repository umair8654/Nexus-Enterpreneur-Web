import React, { createContext, useContext, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  AvailabilitySlot,
  MeetingRequest,
  ConfirmedMeeting,
  MeetingRequestStatus,
} from '../types/meetings';

interface MeetingsContextType {
  availabilitySlots: AvailabilitySlot[];
  meetingRequests: MeetingRequest[];
  confirmedMeetings: ConfirmedMeeting[];
  addAvailabilitySlot: (slot: Omit<AvailabilitySlot, 'id' | 'userId'>) => void;
  updateAvailabilitySlot: (id: string, updates: Partial<AvailabilitySlot>) => void;
  removeAvailabilitySlot: (id: string) => void;
  sendMeetingRequest: (
    request: Omit<MeetingRequest, 'id' | 'status' | 'createdAt' | 'fromUserId' | 'fromUserName'>
  ) => void;
  respondToMeetingRequest: (id: string, status: 'accepted' | 'declined') => void;
  getUpcomingMeetings: () => ConfirmedMeeting[];
}

const MeetingsContext = createContext<MeetingsContextType | undefined>(undefined);

const SLOTS_KEY = 'nexus_availability_slots';
const REQUESTS_KEY = 'nexus_meeting_requests';
const MEETINGS_KEY = 'nexus_confirmed_meetings';

const seedRequests: MeetingRequest[] = [
  {
    id: 'req-seed-1',
    fromUserId: 'i1',
    fromUserName: 'Michael Rodriguez',
    toUserId: 'e1',
    toUserName: 'Sarah Chen',
    date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    startTime: '14:00',
    endTime: '15:00',
    title: 'Series A Discussion',
    message: 'Would love to discuss your growth metrics and funding round.',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
];

const seedMeetings: ConfirmedMeeting[] = [
  {
    id: 'm1',
    title: 'Funding Strategy Discussion',
    date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    startTime: '10:00',
    endTime: '11:00',
    participantIds: ['e1', 'i1'],
    participantNames: ['Sarah Chen', 'Michael Rodriguez'],
    status: 'confirmed',
  },
];

export const MeetingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [availabilitySlots, setAvailabilitySlots] = useLocalStorage<AvailabilitySlot[]>(
    SLOTS_KEY,
    []
  );
  const [meetingRequests, setMeetingRequests] = useLocalStorage<MeetingRequest[]>(
    REQUESTS_KEY,
    seedRequests
  );
  const [confirmedMeetings, setConfirmedMeetings] = useLocalStorage<ConfirmedMeeting[]>(
    MEETINGS_KEY,
    seedMeetings
  );

  const addAvailabilitySlot = useCallback(
    (slot: Omit<AvailabilitySlot, 'id' | 'userId'>) => {
      if (!user) return;
      const newSlot: AvailabilitySlot = {
        ...slot,
        id: `slot-${Date.now()}`,
        userId: user.id,
      };
      setAvailabilitySlots((prev) => [...prev, newSlot]);
    },
    [user, setAvailabilitySlots]
  );

  const updateAvailabilitySlot = useCallback(
    (id: string, updates: Partial<AvailabilitySlot>) => {
      setAvailabilitySlots((prev) =>
        prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
      );
    },
    [setAvailabilitySlots]
  );

  const removeAvailabilitySlot = useCallback(
    (id: string) => {
      setAvailabilitySlots((prev) => prev.filter((s) => s.id !== id));
    },
    [setAvailabilitySlots]
  );

  const sendMeetingRequest = useCallback(
    (
      request: Omit<
        MeetingRequest,
        'id' | 'status' | 'createdAt' | 'fromUserId' | 'fromUserName'
      >
    ) => {
      if (!user) return;
      const newRequest: MeetingRequest = {
        ...request,
        id: `req-${Date.now()}`,
        fromUserId: user.id,
        fromUserName: user.name,
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      setMeetingRequests((prev) => [...prev, newRequest]);
    },
    [user, setMeetingRequests]
  );

  const respondToMeetingRequest = useCallback(
    (id: string, status: 'accepted' | 'declined') => {
      setMeetingRequests((prev) => {
        const updated = prev.map((r) =>
          r.id === id ? { ...r, status: status as MeetingRequestStatus } : r
        );
        if (status === 'accepted') {
          const request = prev.find((r) => r.id === id);
          if (request) {
            const meeting: ConfirmedMeeting = {
              id: `meet-${Date.now()}`,
              title: request.title,
              date: request.date,
              startTime: request.startTime,
              endTime: request.endTime,
              participantIds: [request.fromUserId, request.toUserId],
              participantNames: [request.fromUserName, request.toUserName],
              status: 'confirmed',
            };
            setConfirmedMeetings((meetings) => [...meetings, meeting]);
          }
        }
        return updated;
      });
    },
    [setMeetingRequests, setConfirmedMeetings]
  );

  const getUpcomingMeetings = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return confirmedMeetings
      .filter((m) => m.date >= today && m.status === 'confirmed')
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [confirmedMeetings]);

  return (
    <MeetingsContext.Provider
      value={{
        availabilitySlots: availabilitySlots.filter((s) => !user || s.userId === user.id),
        meetingRequests,
        confirmedMeetings,
        addAvailabilitySlot,
        updateAvailabilitySlot,
        removeAvailabilitySlot,
        sendMeetingRequest,
        respondToMeetingRequest,
        getUpcomingMeetings,
      }}
    >
      {children}
    </MeetingsContext.Provider>
  );
};

export const useMeetings = (): MeetingsContextType => {
  const ctx = useContext(MeetingsContext);
  if (!ctx) throw new Error('useMeetings must be used within MeetingsProvider');
  return ctx;
};
