import { AlertTriangle, CheckCircle, Info, XCircle } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'success' | 'info' | 'warning';
}

export function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'info',
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  const icons = {
    danger: <XCircle className="w-12 h-12 text-[#EF4444]" />,
    success: <CheckCircle className="w-12 h-12 text-[#10B981]" />,
    warning: <AlertTriangle className="w-12 h-12 text-[#F59E0B]" />,
    info: <Info className="w-12 h-12 text-[#3B82F6]" />,
  };

  const buttonColors = {
    danger: 'bg-[#EF4444] hover:bg-[#DC2626]',
    success: 'bg-[#10B981] hover:bg-[#059669]',
    warning: 'bg-[#F59E0B] hover:bg-[#D97706]',
    info: 'bg-[#3B82F6] hover:bg-[#2563EB]',
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4">{icons[type]}</div>
            <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">{title}</h3>
            <p className="text-[#6B7280] mb-6">{message}</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-[#F7F8FA] border border-[#E5E7EB] text-[#1A1A1A] rounded-lg font-medium hover:bg-[#F3F4F6] transition-colors"
            >
              {cancelText}
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className={`flex-1 px-4 py-2.5 text-white rounded-lg font-medium transition-colors ${buttonColors[type]}`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
