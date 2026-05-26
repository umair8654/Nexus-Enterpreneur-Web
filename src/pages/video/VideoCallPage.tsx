import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { VideoCallInterface, CallType } from '../../components/video/VideoCallInterface';
import { findUserById } from '../../data/users';
import { Button } from '../../components/ui/Button';

export const VideoCallPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const callType: CallType = searchParams.get('type') === 'voice' ? 'voice' : 'video';
  const partnerId = searchParams.get('partner');
  const partnerUser = partnerId ? findUserById(partnerId) : null;
  const autoStart = Boolean(partnerId);

  const partner = partnerUser
    ? { id: partnerUser.id, name: partnerUser.name, avatarUrl: partnerUser.avatarUrl }
    : undefined;

  const backHref = partnerId ? `/chat/${partnerId}` : '/messages';

  return (
    <div className="space-y-6 animate-fade-in" data-tour="video-call">
      <PageHeader
        title={callType === 'voice' ? 'Voice Call' : 'Video Call'}
        description={
          partner
            ? `Calling ${partner.name}`
            : 'Connect with investors or entrepreneurs'
        }
        actions={
          <Link to={backHref}>
            <Button variant="outline" size="sm" leftIcon={<ArrowLeft size={16} />}>
              Back to messages
            </Button>
          </Link>
        }
      />
      <VideoCallInterface callType={callType} partner={partner} autoStart={autoStart} />
    </div>
  );
};
