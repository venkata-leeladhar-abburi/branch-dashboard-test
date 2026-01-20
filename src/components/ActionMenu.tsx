import { useState, useRef, useEffect } from 'react';
import { MoreVertical, Edit, Trash2, Copy, Eye, Download, Share2, Archive, Star, CheckCircle, XCircle, Clock, Users, Settings, Send, FileText } from 'lucide-react';

interface ActionMenuProps {
  actions: Array<{
    label: string;
    icon?: string;
    onClick: () => void;
    danger?: boolean;
    divider?: boolean;
  }>;
  size?: 'sm' | 'md' | 'lg';
}

const iconMap: Record<string, any> = {
  edit: Edit,
  delete: Trash2,
  copy: Copy,
  view: Eye,
  download: Download,
  share: Share2,
  archive: Archive,
  star: Star,
  approve: CheckCircle,
  reject: XCircle,
  pending: Clock,
  users: Users,
  settings: Settings,
  send: Send,
  details: FileText,
};

export function ActionMenu({ actions, size = 'md' }: ActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const buttonSizeClasses = {
    sm: 'p-1',
    md: 'p-2',
    lg: 'p-2.5',
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className={`${buttonSizeClasses[size]} hover:bg-[#F3F4F6] rounded-lg transition-colors`}
      >
        <MoreVertical className={`${sizeClasses[size]} text-[#6B7280]`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-48 bg-white border border-[#E5E7EB] rounded-lg shadow-lg py-1 z-50">
          {actions.map((action, index) => {
            const Icon = action.icon ? iconMap[action.icon] : null;
            
            if (action.divider) {
              return <div key={index} className="h-px bg-[#E5E7EB] my-1" />;
            }

            return (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  action.onClick();
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2 text-sm text-left hover:bg-[#F7F8FA] transition-colors ${
                  action.danger ? 'text-[#EF4444]' : 'text-[#1A1A1A]'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{action.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
