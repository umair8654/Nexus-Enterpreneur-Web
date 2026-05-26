import React, { useState, useEffect } from 'react';
import { Joyride, STATUS, type CallBackProps } from 'react-joyride';
import { useAuth } from '../../context/AuthContext';

const TOUR_KEY = 'nexus_onboarding_complete';

export const OnboardingTour: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const [run, setRun] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user && !localStorage.getItem(TOUR_KEY)) {
      const timer = setTimeout(() => setRun(true), 800);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, user]);

  const handleCallback = (data: CallBackProps) => {
    if (data.status === STATUS.FINISHED || data.status === STATUS.SKIPPED) {
      localStorage.setItem(TOUR_KEY, 'true');
      setRun(false);
    }
  };

  if (!isAuthenticated) return null;

  return (
    <Joyride
      steps={[
        {
          target: '[data-tour="sidebar-nav"]',
          content:
            'Welcome to Nexus! Use the sidebar to access Calendar, Video Calls, Document Chamber, and Payments.',
          disableBeacon: true,
        },
        {
          target: 'main',
          content:
            'Your role-based dashboard shows collaboration requests, meetings, and recommended partners.',
        },
      ]}
      run={run}
      continuous
      showProgress
      showSkipButton
      callback={handleCallback}
      styles={{
        options: {
          primaryColor: '#2563EB',
          zIndex: 10000,
        },
      }}
    />
  );
};
