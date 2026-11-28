import React, { useState, useEffect } from 'react';
import { SignInCard } from './SignInCard';
import { RegisterCard } from './RegisterCard';
import { Role } from '../../types';
import { sounds } from '../../utils/soundEffects';
import { LogIn, UserPlus, Columns } from 'lucide-react';

interface AuthPortalViewProps {
  initialMode?: 'signin' | 'register' | 'both';
  initialRole?: Role | null;
  isModal?: boolean;
  onClose?: () => void;
}

export const AuthPortalView: React.FC<AuthPortalViewProps> = ({
  initialMode = 'signin',
  initialRole = null,
  isModal = false,
  onClose
}) => {
  const [viewMode, setViewMode] = useState<'signin' | 'register' | 'both'>(initialMode);

  useEffect(() => {
    setViewMode(initialMode);
  }, [initialMode]);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Top View Selector Pill Bar */}
      <div className="mb-4 flex items-center justify-center">
        <div className="inline-flex p-1 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200 shadow-md">
          <button
            type="button"
            onClick={() => {
              sounds.playNavClick();
              setViewMode('signin');
            }}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              viewMode === 'signin'
                ? 'bg-[#002752] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In Portal</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sounds.playNavClick();
              setViewMode('register');
            }}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
              viewMode === 'register'
                ? 'bg-[#002752] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Register Portal</span>
          </button>

          <button
            type="button"
            onClick={() => {
              sounds.playNavClick();
              setViewMode('both');
            }}
            className={`hidden lg:flex px-4 py-1.5 rounded-xl text-xs font-bold transition-all items-center space-x-1.5 cursor-pointer ${
              viewMode === 'both'
                ? 'bg-[#002752] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Side-by-Side View</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'both' ? (
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 items-start max-w-7xl animate-in fade-in duration-200">
          <SignInCard
            initialRole={initialRole}
            onSwitchToRegister={() => setViewMode('register')}
            onClose={onClose}
            isModal={isModal}
          />
          <RegisterCard
            onSwitchToSignIn={() => setViewMode('signin')}
            onClose={onClose}
            isModal={isModal}
          />
        </div>
      ) : viewMode === 'signin' ? (
        <div className="w-full max-w-[620px] animate-in fade-in duration-200">
          <SignInCard
            initialRole={initialRole}
            onSwitchToRegister={() => setViewMode('register')}
            onClose={onClose}
            isModal={isModal}
          />
        </div>
      ) : (
        <div className="w-full max-w-[620px] animate-in fade-in duration-200">
          <RegisterCard
            onSwitchToSignIn={() => setViewMode('signin')}
            onClose={onClose}
            isModal={isModal}
          />
        </div>
      )}
    </div>
  );
};
