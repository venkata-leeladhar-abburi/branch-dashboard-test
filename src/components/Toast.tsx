import { useEffect } from 'react';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, type, onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-[#10B981]" />,
    error: <XCircle className="w-5 h-5 text-[#EF4444]" />,
    warning: <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />,
    info: <Info className="w-5 h-5 text-[#3B82F6]" />,
  };

  const bgColors = {
    success: 'bg-[#D1FAE5] border-[#10B981]',
    error: 'bg-[#FEE2E2] border-[#EF4444]',
    warning: 'bg-[#FEF3C7] border-[#F59E0B]',
    info: 'bg-[#DBEAFE] border-[#3B82F6]',
  };

  return (
    <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 border-l-4 rounded-lg shadow-lg ${bgColors[type]} animate-slide-in-right`}>
      {icons[type]}
      <span className="text-sm font-medium text-[#1A1A1A]">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 hover:bg-black/10 rounded p-1 transition-colors"
      >
        <X className="w-4 h-4 text-[#6B7280]" />
      </button>
    </div>
  );
}
