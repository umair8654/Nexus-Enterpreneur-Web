import React, { useState, useEffect } from 'react';
import {
  Phone,
  PhoneOff,
  Video,
  VideoOff,
  Mic,
  MicOff,
  MonitorUp,
  Users,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { ParticipantCard } from './ParticipantCard';
import { useAuth } from '../../context/AuthContext';

export type CallType = 'voice' | 'video';

interface CallPartner {
  id: string;
  name: string;
  avatarUrl: string;
}

interface VideoCallInterfaceProps {
  callType?: CallType;
  partner?: CallPartner;
  autoStart?: boolean;
}

export const VideoCallInterface: React.FC<VideoCallInterfaceProps> = ({
  callType = 'video',
  partner,
  autoStart = false,
}) => {
  const { user } = useAuth();
  const isVoiceCall = callType === 'voice';

  const [inCall, setInCall] = useState(autoStart);
  const [videoEnabled, setVideoEnabled] = useState(!isVoiceCall);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);

  const remoteParticipant = partner ?? {
    id: 'partner',
    name: user?.role === 'investor' ? 'Sarah Chen' : 'Michael Rodriguez',
    avatarUrl: 'https://ui-avatars.com/api/?name=Partner&background=random',
  };

  useEffect(() => {
    if (autoStart) {
      setInCall(true);
      setVideoEnabled(!isVoiceCall);
    }
  }, [autoStart, isVoiceCall]);

  const endCall = () => {
    setInCall(false);
    setScreenSharing(false);
    setVideoEnabled(!isVoiceCall);
  };

  if (!inCall) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div
          className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${
            isVoiceCall ? 'bg-secondary-100' : 'bg-primary-100'
          }`}
        >
          {isVoiceCall ? (
            <Phone size={40} className="text-secondary-600" />
          ) : (
            <Users size={40} className="text-primary-600" />
          )}
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          {isVoiceCall ? 'Voice call' : 'Video call'}
          {partner ? ` with ${partner.name}` : ''}
        </h2>
        <p className="text-gray-600 mt-2 max-w-md">
          {isVoiceCall
            ? 'Start an audio-only call. Microphone controls are simulated on the frontend.'
            : 'Start a video call with camera and microphone. All controls are simulated on the frontend.'}
        </p>
        <Button
          size="lg"
          className="mt-8"
          variant={isVoiceCall ? 'secondary' : 'primary'}
          leftIcon={<Phone size={20} />}
          onClick={() => {
            setInCall(true);
            setVideoEnabled(!isVoiceCall);
          }}
        >
          {isVoiceCall ? 'Start Voice Call' : 'Start Video Call'}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] min-h-[400px]">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">
            {isVoiceCall ? 'Voice call' : 'Video call'} · Connected
          </p>
          <h3 className="text-lg font-semibold text-gray-900">{remoteParticipant.name}</h3>
        </div>
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full ${
            isVoiceCall ? 'bg-secondary-100 text-secondary-800' : 'bg-primary-100 text-primary-800'
          }`}
        >
          {isVoiceCall ? 'Audio only' : 'HD Video'}
        </span>
      </div>

      {screenSharing && !isVoiceCall && (
        <div className="mb-4 p-3 bg-primary-50 border border-primary-200 rounded-lg text-sm text-primary-800 flex items-center gap-2">
          <MonitorUp size={18} />
          Screen sharing active (simulated)
        </div>
      )}

      <div
        className={`flex-1 gap-4 mb-4 ${
          isVoiceCall
            ? 'flex flex-col items-center justify-center max-w-md mx-auto w-full'
            : 'grid grid-cols-1 md:grid-cols-2'
        }`}
      >
        <ParticipantCard
          name={user?.name ?? 'You'}
          avatarUrl={user?.avatarUrl}
          isLocal
          videoEnabled={videoEnabled}
          audioEnabled={audioEnabled}
        />
        <ParticipantCard
          name={remoteParticipant.name}
          avatarUrl={remoteParticipant.avatarUrl}
          videoEnabled={!isVoiceCall}
          audioEnabled={true}
          isSpeaking={isVoiceCall}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 py-4 bg-gray-900 rounded-xl">
        <Button
          variant={audioEnabled ? 'ghost' : 'error'}
          className={audioEnabled ? 'text-white hover:bg-gray-700' : ''}
          onClick={() => setAudioEnabled(!audioEnabled)}
          aria-label={audioEnabled ? 'Mute microphone' : 'Unmute microphone'}
        >
          {audioEnabled ? <Mic size={22} /> : <MicOff size={22} />}
        </Button>

        {!isVoiceCall && (
          <>
            <Button
              variant={videoEnabled ? 'ghost' : 'error'}
              className={videoEnabled ? 'text-white hover:bg-gray-700' : ''}
              onClick={() => setVideoEnabled(!videoEnabled)}
              aria-label={videoEnabled ? 'Turn off camera' : 'Turn on camera'}
            >
              {videoEnabled ? <Video size={22} /> : <VideoOff size={22} />}
            </Button>
            <Button
              variant="ghost"
              className={`text-white hover:bg-gray-700 ${screenSharing ? 'ring-2 ring-primary-400' : ''}`}
              onClick={() => setScreenSharing(!screenSharing)}
              aria-label="Toggle screen share"
            >
              <MonitorUp size={22} />
            </Button>
          </>
        )}

        {isVoiceCall && (
          <Button
            variant="ghost"
            className="text-white hover:bg-gray-700"
            onClick={() => {
              setVideoEnabled(true);
            }}
            aria-label="Switch to video"
            title="Switch to video (simulated)"
          >
            <Video size={22} />
          </Button>
        )}

        <Button variant="error" leftIcon={<PhoneOff size={20} />} onClick={endCall}>
          End Call
        </Button>
      </div>
    </div>
  );
};
