import React from 'react';
import {
  Home,
  Building2,
  CircleDollarSign,
  Users,
  MessageCircle,
  Bell,
  FileText,
  Settings,
  HelpCircle,
  Calendar,
  Video,
  FolderLock,
  Wallet,
} from 'lucide-react';
import { User } from '../types';

export interface NavItem {
  to: string;
  icon: React.ReactNode;
  text: string;
}

export function getSidebarItems(user: User): { mainItems: NavItem[]; commonItems: NavItem[] } {
  const collaborationItems: NavItem[] = [
    { to: '/calendar', icon: <Calendar size={20} />, text: 'Calendar' },
    { to: '/video-call', icon: <Video size={20} />, text: 'Video Call' },
    { to: '/document-chamber', icon: <FolderLock size={20} />, text: 'Document Chamber' },
    { to: '/payments', icon: <Wallet size={20} />, text: 'Payments' },
  ];

  const entrepreneurItems: NavItem[] = [
    { to: '/dashboard/entrepreneur', icon: <Home size={20} />, text: 'Dashboard' },
    { to: '/profile/entrepreneur/' + user.id, icon: <Building2 size={20} />, text: 'My Startup' },
    { to: '/investors', icon: <CircleDollarSign size={20} />, text: 'Find Investors' },
    ...collaborationItems,
    { to: '/messages', icon: <MessageCircle size={20} />, text: 'Messages' },
    { to: '/notifications', icon: <Bell size={20} />, text: 'Notifications' },
    { to: '/documents', icon: <FileText size={20} />, text: 'Documents' },
  ];

  const investorItems: NavItem[] = [
    { to: '/dashboard/investor', icon: <Home size={20} />, text: 'Dashboard' },
    { to: '/profile/investor/' + user.id, icon: <CircleDollarSign size={20} />, text: 'My Portfolio' },
    { to: '/entrepreneurs', icon: <Users size={20} />, text: 'Find Startups' },
    ...collaborationItems,
    { to: '/messages', icon: <MessageCircle size={20} />, text: 'Messages' },
    { to: '/notifications', icon: <Bell size={20} />, text: 'Notifications' },
    { to: '/deals', icon: <FileText size={20} />, text: 'Deals' },
  ];

  const commonItems: NavItem[] = [
    { to: '/settings', icon: <Settings size={20} />, text: 'Settings' },
    { to: '/help', icon: <HelpCircle size={20} />, text: 'Help & Support' },
  ];

  return {
    mainItems: user.role === 'entrepreneur' ? entrepreneurItems : investorItems,
    commonItems,
  };
}
