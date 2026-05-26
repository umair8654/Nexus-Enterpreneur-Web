import React from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getSidebarItems } from '../../config/navigation';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileSidebar: React.FC<MobileSidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  if (!user || !isOpen) return null;

  const { mainItems, commonItems } = getSidebarItems(user);

  return (
    <>
      <div
        className="fixed inset-0 bg-gray-900/50 z-40 md:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="fixed inset-y-0 left-0 w-64 bg-white z-50 shadow-xl md:hidden flex flex-col animate-slide-in">
        <div className="flex items-center justify-between p-4 border-b">
          <span className="font-bold text-gray-900">Menu</span>
          <button type="button" onClick={onClose} className="p-2 rounded-md hover:bg-gray-100" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1" data-tour="sidebar-nav">
          {mainItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center py-2.5 px-4 rounded-md text-sm font-medium ${
                  isActive ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-100'
                }`
              }
            >
              <span className="mr-3">{item.icon}</span>
              {item.text}
            </NavLink>
          ))}
          <div className="pt-4 mt-4 border-t">
            {commonItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center py-2.5 px-4 rounded-md text-sm font-medium ${
                    isActive ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                <span className="mr-3">{item.icon}</span>
                {item.text}
              </NavLink>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
};
