'use client';

import {
  LayoutDashboard,
  Calendar,
  CalendarPlus,
  FileText,
  Target,
  Users,
  Clock,
  CheckCircle,
  List,
  Download,
  Video,
  Image,
  Megaphone,
  Trophy,
  GraduationCap,
  CalendarDays,
  Map,
  Zap,
  Award,
  Briefcase,
  Star,
  Medal,
  Settings,
  User,
  Bell,
  Lock,
  Globe,
  BookOpen,
  MessageCircle,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  LogOut,
  UserCircle
} from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
// import { signOut } from 'next-auth/react';

export function Sidebar() {
  const [expandedSections, setExpandedSections] = useState<string[]>(['dashboard', 'events']);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const pathname = usePathname();

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const isActive = (path: string) => pathname === path;

  return (
    <div className="w-[240px] bg-white border-r border-[#E5E7EB] flex flex-col h-full">
      {/* Logo/Agency Section */}
      <div className="p-4 border-b border-[#E5E7EB]">
        <Link
          href="/settings/branch"
          className="w-full flex items-center gap-3 px-2 py-2 rounded-lg bg-[#F7F8FA] hover:bg-[#F3F4F6] transition-colors"
        >
          <div className="w-8 h-8 bg-[#1A1A1A] rounded-lg flex items-center justify-center text-white font-bold text-sm">
            CS
          </div>
          <div className="flex-1 text-left">
            <div className="text-xs text-[#6B7280]">Department</div>
            <div className="text-sm font-semibold text-[#1A1A1A]">CSE Branch</div>
          </div>
          <ChevronDown className="w-4 h-4 text-[#6B7280]" />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        {/* DASHBOARD */}
        <div className="mb-6">
          <div className="text-xs font-semibold text-[#6B7280] mb-3 px-2">DASHBOARD</div>
          <NavItem
            icon={LayoutDashboard}
            label="Overview"
            href="/"
            active={isActive('/')}
          />
        </div>

        {/* EVENTS MANAGEMENT */}
        <div className="mb-6">
          <NavSection
            title="EVENTS MANAGEMENT"
            isExpanded={expandedSections.includes('events')}
            onToggle={() => toggleSection('events')}
          />
          {expandedSections.includes('events') && (
            <div className="ml-2">
              <NavItem
                icon={Calendar}
                label="All Events"
                href="/events"
                active={isActive('/events')}
              />
              <NavItem
                icon={CalendarPlus}
                label="Add New Event"
                href="/events/create"
                active={isActive('/events/create')}
              />
              <NavItem icon={FileText} label="Event Templates" href="/events/templates" active={isActive('/events/templates')} />
              <NavItem icon={Target} label="Event Analytics" href="/events/analytics" active={isActive('/events/analytics')} />
            </div>
          )}
        </div>

        {/* REGISTRATIONS */}
        <div className="mb-6">
          <NavSection
            title="REGISTRATIONS"
            isExpanded={expandedSections.includes('registrations')}
            onToggle={() => toggleSection('registrations')}
          />
          {expandedSections.includes('registrations') && (
            <div className="ml-2">
              <NavItem icon={Users} label="All Registrations" href="/registrations" active={isActive('/registrations')} />
              <NavItem icon={Clock} label="Pending Approvals" href="/registrations/pending" active={isActive('/registrations/pending')} />
              <NavItem icon={CheckCircle} label="Confirmed" href="/registrations/confirmed" active={isActive('/registrations/confirmed')} />
              <NavItem icon={List} label="Waitlist Management" href="/registrations/waitlist" active={isActive('/registrations/waitlist')} />
              <NavItem icon={Download} label="Bulk Import/Export" href="/tools/bulk-import" active={isActive('/tools/bulk-import')} />
            </div>
          )}
        </div>

        {/* CONTENT MANAGEMENT */}
        <div className="mb-6">
          <NavSection
            title="CONTENT MANAGEMENT"
            isExpanded={expandedSections.includes('content')}
            onToggle={() => toggleSection('content')}
          />
          {expandedSections.includes('content') && (
            <div className="ml-2">
              <NavItem icon={Video} label="Promo Video & Logo" href="/media/promo" active={isActive('/media/promo')} />
              <NavItem
                icon={Image}
                label="Gallery Management"
                href="/gallery"
                active={isActive('/gallery')}
              />
              <NavItem icon={Megaphone} label="Updates & Announcements" href="/announcements" active={isActive('/announcements')} />
              <NavItem icon={Trophy} label="Winners Announcement" href="/winners" active={isActive('/winners')} />
              <NavItem icon={GraduationCap} label="Best Outgoing Students" href="/achievements/outgoing-students" active={isActive('/achievements/outgoing-students')} />
            </div>
          )}
        </div>

        {/* SCHEDULE & ROADMAP */}
        <div className="mb-6">
          <NavSection
            title="SCHEDULE & ROADMAP"
            isExpanded={expandedSections.includes('schedule')}
            onToggle={() => toggleSection('schedule')}
          />
          {expandedSections.includes('schedule') && (
            <div className="ml-2">
              <NavItem icon={CalendarDays} label="Event Calendar" href="/events/calendar" active={isActive('/events/calendar')} />
              <NavItem icon={Map} label="Timeline/Roadmap" href="/tools/timeline" active={isActive('/tools/timeline')} />
              <NavItem icon={Zap} label="Quick Schedule Editor" href="/tools/schedule-editor" active={isActive('/tools/schedule-editor')} />
            </div>
          )}
        </div>

        {/* ACHIEVEMENTS */}
        <div className="mb-6">
          <NavSection
            title="ACHIEVEMENTS"
            isExpanded={expandedSections.includes('achievements')}
            onToggle={() => toggleSection('achievements')}
          />
          {expandedSections.includes('achievements') && (
            <div className="ml-2">
              <NavItem icon={Award} label="Branch Achievements" href="/achievements/branch" active={isActive('/achievements/branch')} />
              <NavItem icon={GraduationCap} label="Academic Achievements" href="/achievements/academic" active={isActive('/achievements/academic')} />
              <NavItem icon={Briefcase} label="Placement Records" href="/placements" active={isActive('/placements')} />
              <NavItem icon={Star} label="Awards & Recognition" href="/achievements/awards" active={isActive('/achievements/awards')} />
            </div>
          )}
        </div>

        {/* SPORTS */}
        <div className="mb-6">
          <NavSection
            title="SPORTS"
            isExpanded={expandedSections.includes('sports')}
            onToggle={() => toggleSection('sports')}
          />
          {expandedSections.includes('sports') && (
            <div className="ml-2">
              <NavItem icon={Medal} label="Team Registration" href="/sports/registration" active={isActive('/sports/registration')} />
              <NavItem icon={Trophy} label="Championship Tracking" href="/sports/championship" active={isActive('/sports/championship')} />
            </div>
          )}
        </div>

        {/* SETTINGS */}
        <div className="mb-6">
          <NavSection
            title="SETTINGS"
            isExpanded={expandedSections.includes('settings')}
            onToggle={() => toggleSection('settings')}
          />
          {expandedSections.includes('settings') && (
            <div className="ml-2">
              <NavItem icon={Settings} label="Branch Settings" href="/settings/branch" active={isActive('/settings/branch')} />
              <NavItem icon={User} label="Admin Profile" href="/profile" active={isActive('/profile')} />
              <NavItem icon={Bell} label="Notification Settings" href="/settings/notifications" active={isActive('/settings/notifications')} />
              <NavItem icon={Lock} label="Access Control" href="/settings/access" active={isActive('/settings/access')} />
              <NavItem icon={Globe} label="Integration Settings" href="/settings/integrations" active={isActive('/settings/integrations')} />
            </div>
          )}
        </div>

        {/* HELP & SUPPORT */}
        <div>
          <div className="text-xs font-semibold text-[#6B7280] mb-3 px-2">HELP & SUPPORT</div>
          <NavItem icon={BookOpen} label="Documentation" href="/documentation" active={isActive('/documentation')} />
          <NavItem icon={MessageCircle} label="Contact Support" href="/contact-support" active={isActive('/contact-support')} />
          <NavItem icon={HelpCircle} label="FAQs" href="/faqs" active={isActive('/faqs')} />
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-[#E5E7EB] relative">
        <button
          onClick={() => setShowUserMenu(!showUserMenu)}
          className="w-full flex items-center gap-3 px-2 py-1 rounded-lg hover:bg-[#F7F8FA] transition-colors"
        >
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
            alt="User"
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1 text-left">
            <div className="text-sm font-semibold text-[#1A1A1A]">Salung Prastyo</div>
            <div className="text-xs text-[#6B7280]">CSE HOD</div>
          </div>
          <ChevronDown className={`w-4 h-4 text-[#6B7280] transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
        </button>

        {/* User Dropdown Menu */}
        {showUserMenu && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-white rounded-lg shadow-lg border border-[#E5E7EB] py-2 z-50">
            <Link
              href="/profile"
              onClick={() => setShowUserMenu(false)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
            >
              <UserCircle className="w-4 h-4 text-[#6B7280]" />
              <span>View Profile</span>
            </Link>

            <Link
              href="/settings/branch"
              onClick={() => setShowUserMenu(false)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
            >
              <Settings className="w-4 h-4 text-[#6B7280]" />
              <span>Settings</span>
            </Link>

            <Link
              href="/settings/notifications"
              onClick={() => setShowUserMenu(false)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#1A1A1A] hover:bg-[#F7F8FA] transition-colors"
            >
              <Bell className="w-4 h-4 text-[#6B7280]" />
              <span>Notifications</span>
            </Link>

            {/* Logout removed */}
          </div>
        )}
      </div>
    </div>
  );
}

function NavSection({
  title,
  isExpanded,
  onToggle
}: {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between px-2 py-1 mb-2 text-xs font-semibold text-[#6B7280] hover:text-[#1A1A1A] transition-colors"
    >
      <span>{title}</span>
      <ChevronRight className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
    </button>
  );
}

function NavItem({
  icon: Icon,
  label,
  active = false,
  href
}: {
  icon: any;
  label: string;
  active?: boolean;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition-colors ${active
        ? 'bg-[#1A1A1A] text-white'
        : 'text-[#6B7280] hover:bg-[#F7F8FA]'
        }`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-sm font-medium">{label}</span>
    </Link>
  );
}