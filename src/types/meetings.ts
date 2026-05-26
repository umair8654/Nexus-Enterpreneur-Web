export type MeetingRequestStatus = 'pending' | 'accepted' | 'declined';
export type MeetingStatus = 'scheduled' | 'confirmed' | 'cancelled';

export interface AvailabilitySlot {
  id: string;
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  label?: string;
}

export interface MeetingRequest {
  id: string;
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  toUserName: string;
  date: string;
  startTime: string;
  endTime: string;
  title: string;
  message: string;
  status: MeetingRequestStatus;
  createdAt: string;
}

export interface ConfirmedMeeting {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  participantIds: string[];
  participantNames: string[];
  status: MeetingStatus;
}
