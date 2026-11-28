import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { PortalSignPages } from './PortalSignPages';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, authModalRole, closeAuthModal } = useApp();

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isAuthModalOpen) {
        closeAuthModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
    >
      <div className="w-full h-full min-h-screen overflow-y-auto">
        <PortalSignPages
          initialRole={authModalRole || 'trainee'}
          isModal={true}
          onClose={closeAuthModal}
        />
      </div>
    </div>
  );
};

