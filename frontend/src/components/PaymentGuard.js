import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

/**
 * PaymentGuard - Protects routes that require payment
 * Redirects unpaid users to /pricing page
 */
export default function PaymentGuard({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (!user.hasPaid) {
    return <Navigate to="/pricing" replace />;
  }

  return children;
}
