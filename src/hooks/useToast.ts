import { useState, useCallback } from 'react';

type ToastType = {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
} | null;

export function useToast() {
  const [toast, setToast] = useState<ToastType>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    setToast({ message, type });
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  return {
    toast,
    showToast,
    hideToast,
    setToast,
  };
}
