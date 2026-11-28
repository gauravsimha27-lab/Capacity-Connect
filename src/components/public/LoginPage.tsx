import React from 'react';
import { useApp } from '../../context/AppContext';
import { PortalSignPages } from '../auth/PortalSignPages';

export const LoginPage: React.FC = () => {
  const { authModalRole } = useApp();

  return (
    <PortalSignPages
      initialRole={authModalRole || 'trainee'}
      isModal={false}
    />
  );
};

