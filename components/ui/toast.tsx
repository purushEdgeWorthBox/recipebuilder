import toast, { Toaster } from 'react-hot-toast';
import { useMemo } from 'react';

export const useToastUI = () => {
  return useMemo(
    () => ({
      success: (message: string) => toast.success(message, {
        position: 'top-center',
        duration: 3000,
        style: {
          background: '#FFFFFF',
          color: '#000',
          padding: '12px 16px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        },
      }),
      error: (message: string) => toast.error(message, {
        position: 'top-center',
        duration: 3000,
        style: {
          background: '#FFFFFF',
          color: '#000',
          padding: '12px 16px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        },
      }),
      warning: (message: string) => toast(message, {
        position: 'top-center',
        duration: 3000,
        icon: '⚠️',
        style: {
          background: '#FFFFFF',
          color: '#000',
          padding: '12px 16px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        },
      }),
    }),
    []
  );
};

// Add this component to your app's root layout
export const ToastProvider = () => {
  return <Toaster 
    position="top-center"
    toastOptions={{
      success: {
        duration: 3000,
        style: {
          background: '#FFFFFF',
          color: '#000',
        },
      },
      error: {
        duration: 3000,
        style: {
          background: '#FFFFFF',
          color: '#000',
        },
      },
    }}
  />;
};