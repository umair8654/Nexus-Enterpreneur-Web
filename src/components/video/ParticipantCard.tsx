import React from 'react';
import { Mic, MicOff, Video, VideoOff } from 'lucide-react';
import { Avatar } from '../ui/Avatar';

interface ParticipantCardProps {
  name: string;
  avatarUrl?: string;
  isLocal?: boolean;
  videoEnabled: boolean;
  audioEnabled: boolean;
  isSpeaking?: boolean;
}

export const ParticipantCard: React.FC<ParticipantCardProps> = ({
  name,
  avatarUrl,
  isLocal = false,
  videoEnabled,
  audioEnabled,
  isSpeaking = false,
}) => (
  <div
    className={`relative aspect-video rounded-xl overflow-hidden bg-gray-900 ${
      isSpeaking ? 'ring-2 ring-primary-500' : ''
    }`}
  >
    {videoEnabled ? (
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900 to-secondary-900 flex items-center justify-center">
        <div className="text-center text-white/80">
          <Video size={48} className="mx-auto mb-2 opacity-50" />
          <p className="text-sm">{isLocal ? 'Your camera' : `${name}'s feed`}</p>
          <p className="text-xs opacity-60 mt-1">Simulated WebRTC</p>
        </div>
      </div>
    ) : (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800">
        <Avatar src={avatarUrl} alt={name} size="lg" />
        <p className="mt-3 text-white font-medium">{name}</p>
      </div>
    )}
    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
      <span className="text-xs text-white bg-black/50 px-2 py-1 rounded">
        {name}
        {isLocal && ' (You)'}
      </span>
      <div className="flex gap-1">
        {audioEnabled ? (
          <Mic size={14} className="text-white bg-black/50 p-1 rounded" />
        ) : (
          <MicOff size={14} className="text-error-500 bg-black/50 p-1 rounded" />
        )}
        {videoEnabled ? (
          <Video size={14} className="text-white bg-black/50 p-1 rounded" />
        ) : (
          <VideoOff size={14} className="text-error-500 bg-black/50 p-1 rounded" />
        )}
      </div>
    </div>
  </div>
);
