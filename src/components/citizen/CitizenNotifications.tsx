import React, { useState, useEffect, useMemo } from 'react';
import {
  Bell,
  BellOff,
  CheckCheck,
  Trash2,
  RefreshCw,
  SlidersHorizontal,
  Search,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Megaphone,
  BookOpen,
  UserCheck,
  FileText,
  Info,
  ShieldAlert,
  ExternalLink,
  X,
  ChevronRight,
  Mail,
  MessageSquare,
  Smartphone,
  Filter,
  Check,
  Building2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { UserProfile } from '../../types/auth';
import {
  CitizenNotification,
  NotificationType,
  NotificationPriority,
  NotificationStatus,
  NotificationPreferences,
  NotificationSummaryStats
} from '../../types/notification';

interface CitizenNotificationsProps {
  currentUser: UserProfile | null;
  onNavigateToTrack?: (complaintId?: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

export const CitizenNotifications: React.FC<CitizenNotificationsProps> = ({
  currentUser,
  onNavigateToTrack,
  onNavigateToTab
}) => {
  const citizenId = currentUser?.id || 'USR-CIT-1001';

  // Core Data States
  const [notifications, setNotifications] = useState<CitizenNotification[]>([]);
  const [summary, setSummary] = useState<NotificationSummaryStats>({
    total: 0,
    unread: 0,
    read: 0,
    highPriority: 0
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Selection state for bulk operations
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Filter States
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  // Modals state
  const [selectedNotification, setSelectedNotification] = useState<CitizenNotification | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);

  // Settings State
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    citizen_id: citizenId,
    channels: { email: true, sms: true, whatsapp: true, push: true },
    categories: {
      complaintUpdates: true,
      governmentAnnouncements: true,
      emergencyAlerts: true,
      slaReminders: true,
      charterUpdates: true
    }
  });
  const [savingSettings, setSavingSettings] = useState<boolean>(false);

  // Auto-dismiss toast
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Fetch Notifications API
  const fetchNotifications = async (isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const queryParams = new URLSearchParams({
        citizen_id: citizenId,
        type: typeFilter,
        status: statusFilter,
        priority: priorityFilter,
        search: searchQuery,
        startDate: startDate,
        endDate: endDate
      });

      const res = await fetch(`/api/notifications?${queryParams.toString()}`);
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();

      if (data.success) {
        setNotifications(data.notifications || []);
        if (data.summary) {
          setSummary(data.summary);
        }
      } else {
        throw new Error(data.error || 'Failed to fetch notifications');
      }
    } catch (err: any) {
      console.error('Fetch notifications error:', err);
      setError('Unable to fetch notifications from CCMS server. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Fetch Preferences API
  const fetchPreferences = async () => {
    try {
      const res = await fetch(`/api/notifications/preferences?citizen_id=${citizenId}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.preferences) {
          setPreferences(data.preferences);
        }
      }
    } catch (err) {
      console.error('Fetch preferences error:', err);
    }
  };

  useEffect(() => {
    fetchNotifications();
    fetchPreferences();
  }, [citizenId]);

  // Handle Apply Filters
  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    fetchNotifications();
  };

  // Handle Reset Filters
  const handleResetFilters = () => {
    setTypeFilter('All');
    setStatusFilter('All');
    setPriorityFilter('All');
    setSearchQuery('');
    setStartDate('');
    setEndDate('');
    // Trigger re-fetch with empty filters
    setTimeout(() => {
      fetchNotifications();
    }, 50);
  };

  // Mark Single Notification as Read / Unread
  const handleToggleReadStatus = async (id: string, currentReadStatus: boolean, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      const res = await fetch(`/api/notifications/${id}/read`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_read: !currentReadStatus })
      });
      const data = await res.json();
      if (data.success) {
        setNotifications(prev =>
          prev.map(n => (n.notification_id === id ? data.notification : n))
        );
        // Update summary KPI
        setSummary(prev => ({
          ...prev,
          unread: !currentReadStatus ? Math.max(0, prev.unread - 1) : prev.unread + 1,
          read: !currentReadStatus ? prev.read + 1 : Math.max(0, prev.read - 1)
        }));
        setToastMessage(!currentReadStatus ? 'Notification marked as Read' : 'Notification marked as Unread');
      }
    } catch (err) {
      console.error('Toggle read status error:', err);
    }
  };

  // Mark All as Read
  const handleMarkAllRead = async () => {
    try {
      const res = await fetch('/api/notifications/read-all', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ citizen_id: citizenId })
      });
      const data = await res.json();
      if (data.success) {
        setNotifications(prev =>
          prev.map(n => ({ ...n, is_read: true, status: 'Read' }))
        );
        setSummary(prev => ({
          ...prev,
          unread: 0,
          read: prev.total
        }));
        setToastMessage(`All ${data.updatedCount || ''} notifications marked as Read`);
      }
    } catch (err) {
      console.error('Mark all read error:', err);
    }
  };

  // Delete Single Notification
  const handleDeleteSingle = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      const res = await fetch(`/api/notifications/${id}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        setNotifications(prev => prev.filter(n => n.notification_id !== id));
        setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));
        setSummary(prev => ({
          ...prev,
          total: Math.max(0, prev.total - 1)
        }));
        setToastMessage('Notification deleted successfully');
        if (selectedNotification?.notification_id === id) {
          setSelectedNotification(null);
        }
      }
    } catch (err) {
      console.error('Delete notification error:', err);
    }
  };

  // Bulk Delete Selected
  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) return;
    if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} selected notification(s)?`)) return;

    try {
      const res = await fetch('/api/notifications/bulk', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: selectedIds })
      });
      const data = await res.json();
      if (data.success) {
        setNotifications(prev => prev.filter(n => !selectedIds.includes(n.notification_id)));
        setToastMessage(`${data.deletedCount} notification(s) deleted`);
        setSelectedIds([]);
        fetchNotifications();
      }
    } catch (err) {
      console.error('Bulk delete error:', err);
    }
  };

  // Save Settings
  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      const res = await fetch('/api/notifications/preferences', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preferences)
      });
      const data = await res.json();
      if (data.success) {
        setPreferences(data.preferences);
        setIsSettingsOpen(false);
        setToastMessage('Notification preferences updated successfully');
      }
    } catch (err) {
      console.error('Save preferences error:', err);
    } finally {
      setSavingSettings(false);
    }
  };

  // Checkbox Selection Logic
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(notifications.map(n => n.notification_id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleSelect = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  // Helper for Category Icon & Colors
  const getCategoryTheme = (type: NotificationType) => {
    switch (type) {
      case 'Emergency Alert':
        return {
          icon: AlertTriangle,
          badgeBg: 'bg-rose-100 text-rose-800 border-rose-300',
          iconBg: 'bg-rose-600 text-white',
          border: 'border-l-4 border-l-rose-600'
        };
      case 'SLA Reminder':
        return {
          icon: Clock,
          badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
          iconBg: 'bg-amber-500 text-slate-950',
          border: 'border-l-4 border-l-amber-500'
        };
      case 'Complaint Resolved':
        return {
          icon: CheckCircle2,
          badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
          iconBg: 'bg-emerald-600 text-white',
          border: 'border-l-4 border-l-emerald-600'
        };
      case 'Complaint Closed':
        return {
          icon: CheckCheck,
          badgeBg: 'bg-teal-100 text-teal-900 border-teal-300',
          iconBg: 'bg-teal-700 text-white',
          border: 'border-l-4 border-l-teal-700'
        };
      case 'Complaint Assigned':
        return {
          icon: UserCheck,
          badgeBg: 'bg-indigo-100 text-indigo-900 border-indigo-300',
          iconBg: 'bg-indigo-600 text-white',
          border: 'border-l-4 border-l-indigo-600'
        };
      case 'Complaint Update':
        return {
          icon: RefreshCw,
          badgeBg: 'bg-sky-100 text-sky-900 border-sky-300',
          iconBg: 'bg-sky-600 text-white',
          border: 'border-l-4 border-l-sky-600'
        };
      case 'Government Announcement':
        return {
          icon: Megaphone,
          badgeBg: 'bg-purple-100 text-purple-900 border-purple-300',
          iconBg: 'bg-purple-600 text-white',
          border: 'border-l-4 border-l-purple-600'
        };
      case 'Citizen Charter Update':
        return {
          icon: BookOpen,
          badgeBg: 'bg-blue-100 text-blue-900 border-blue-300',
          iconBg: 'bg-blue-800 text-white',
          border: 'border-l-4 border-l-blue-800'
        };
      default:
        return {
          icon: Bell,
          badgeBg: 'bg-slate-100 text-slate-800 border-slate-300',
          iconBg: 'bg-slate-700 text-white',
          border: 'border-l-4 border-l-slate-500'
        };
    }
  };

  const getPriorityBadge = (priority: NotificationPriority) => {
    switch (priority) {
      case 'Emergency':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-black bg-rose-600 text-white flex items-center gap-1 animate-pulse shadow-2xs">
            <ShieldAlert className="w-3 h-3" />
            EMERGENCY
          </span>
        );
      case 'High':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500 text-slate-950 border border-amber-600 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-slate-950" />
            HIGH PRIORITY
          </span>
        );
      case 'Medium':
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-100 text-blue-900 border border-blue-300">
            Medium Priority
          </span>
        );
      default:
        return (
          <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-300">
            Low Priority
          </span>
        );
    }
  };

  const formatDate = (isoString: string) => {
    try {
      const d = new Date(isoString);
      return d.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return isoString;
    }
  };

  const formatRelativeTime = (isoString: string) => {
    try {
      const nowMs = Date.now();
      const itemMs = new Date(isoString).getTime();
      const diffSec = Math.floor((nowMs - itemMs) / 1000);

      if (diffSec < 60) return 'Just now';
      if (diffSec < 3600) return `${Math.floor(diffSec / 60)} mins ago`;
      if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} hrs ago`;
      if (diffSec < 172800) return 'Yesterday';
      return `${Math.floor(diffSec / 86400)} days ago`;
    } catch {
      return '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-16">
      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-950 text-white px-4 py-3 rounded-lg shadow-xl border border-amber-500/40 flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* GOVERNMENT PAGE HEADER & BREADCRUMB */}
      <div className="bg-white border-b border-slate-300 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5">
          {/* Breadcrumb */}
          <div className="flex items-center text-xs text-slate-500 space-x-2 mb-2 font-medium">
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('portal')}
              className="hover:text-blue-900 hover:underline cursor-pointer"
            >
              Dashboard
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-bold">Notifications</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 bg-blue-900 text-amber-400 text-[10px] font-black uppercase tracking-wider rounded">
                  Citizen Portal
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Greater Visakhapatnam Municipal Corporation (GVMC)
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight flex items-center gap-2.5">
                <Bell className="w-7 h-7 text-amber-500 shrink-0" />
                Citizen Notifications & Official Alerts
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl">
                Stay updated on complaint resolution progress, statutory Citizen Charter SLA milestones, emergency advisories, and official municipal announcements.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => fetchNotifications(true)}
                disabled={refreshing}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-md border border-slate-300 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                title="Fetch latest notifications"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-blue-900 ${refreshing ? 'animate-spin' : ''}`} />
                {refreshing ? 'Refreshing...' : 'Refresh'}
              </button>

              <button
                onClick={() => setIsSettingsOpen(true)}
                className="px-3.5 py-2 bg-blue-950 hover:bg-blue-900 text-white text-xs font-bold rounded-md shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" />
                Notification Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-6 space-y-6">
        {/* TOP KPI CARDS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Notifications</div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">{summary.total}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Recorded in CCMS</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center shrink-0 border border-blue-200">
              <Bell className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Unread Alerts</div>
              <div className="text-2xl sm:text-3xl font-black text-blue-900 mt-1">{summary.unread}</div>
              <div className="text-[11px] text-blue-800 font-semibold mt-0.5">Requires attention</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0 border border-amber-300">
              <BellOff className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Read Status</div>
              <div className="text-2xl sm:text-3xl font-black text-emerald-800 mt-1">{summary.read}</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Acknowledged</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-200">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-300 shadow-2xs flex items-center justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">High Priority</div>
              <div className="text-2xl sm:text-3xl font-black text-rose-700 mt-1">{summary.highPriority}</div>
              <div className="text-[11px] text-rose-800 font-semibold mt-0.5">Urgent & Emergency</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center shrink-0 border border-rose-200">
              <ShieldAlert className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS BAR */}
        <div className="bg-blue-950 text-white rounded-xl p-4 shadow-sm border border-blue-900 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black uppercase tracking-wider text-amber-400 bg-blue-900 px-2.5 py-1 rounded border border-blue-800">
              Quick Actions
            </span>
            <span className="text-xs text-slate-300 font-medium">
              {selectedIds.length > 0 ? (
                <span className="text-amber-300 font-bold">{selectedIds.length} item(s) selected</span>
              ) : (
                'Select notifications to apply batch actions'
              )}
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={handleMarkAllRead}
              className="px-3 py-1.5 bg-blue-800 hover:bg-blue-700 text-white text-xs font-bold rounded transition-all flex items-center gap-1.5 cursor-pointer border border-blue-700"
            >
              <CheckCheck className="w-3.5 h-3.5 text-amber-400" />
              Mark All as Read
            </button>

            <button
              onClick={handleDeleteSelected}
              disabled={selectedIds.length === 0}
              className="px-3 py-1.5 bg-rose-700 hover:bg-rose-800 disabled:opacity-40 text-white text-xs font-bold rounded transition-all flex items-center gap-1.5 cursor-pointer border border-rose-600 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete Selected ({selectedIds.length})
            </button>

            <button
              onClick={() => fetchNotifications(true)}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded transition-all flex items-center gap-1.5 cursor-pointer border border-slate-700"
            >
              <RefreshCw className="w-3.5 h-3.5 text-slate-300" />
              Refresh
            </button>
          </div>
        </div>

        {/* FILTER & SEARCH PANEL */}
        <div className="bg-white rounded-xl border border-slate-300 shadow-2xs p-5">
          <form onSubmit={handleApplyFilters} className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2 text-sm font-black text-slate-900">
                <Filter className="w-4 h-4 text-amber-600" />
                Filter Notifications
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Refine by category, resolution status, date range, or keywords
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {/* Notification Type */}
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                  Notification Category
                </label>
                <select
                  value={typeFilter}
                  onChange={e => setTypeFilter(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 font-medium text-slate-900 focus:ring-2 focus:ring-blue-900 focus:bg-white outline-hidden"
                >
                  <option value="All">All Categories (9)</option>
                  <option value="Complaint Update">Complaint Update</option>
                  <option value="Complaint Assigned">Complaint Assigned</option>
                  <option value="Complaint Resolved">Complaint Resolved</option>
                  <option value="Complaint Closed">Complaint Closed</option>
                  <option value="SLA Reminder">SLA Reminder</option>
                  <option value="Government Announcement">Government Announcement</option>
                  <option value="Citizen Charter Update">Citizen Charter Update</option>
                  <option value="Emergency Alert">Emergency Alert</option>
                  <option value="System Notification">System Notification</option>
                </select>
              </div>

              {/* Status */}
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                  Read Status
                </label>
                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 font-medium text-slate-900 focus:ring-2 focus:ring-blue-900 focus:bg-white outline-hidden"
                >
                  <option value="All">All Statuses</option>
                  <option value="Unread">Unread Only</option>
                  <option value="Read">Read Only</option>
                </select>
              </div>

              {/* Priority */}
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                  Priority
                </label>
                <select
                  value={priorityFilter}
                  onChange={e => setPriorityFilter(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 font-medium text-slate-900 focus:ring-2 focus:ring-blue-900 focus:bg-white outline-hidden"
                >
                  <option value="All">All Priorities</option>
                  <option value="Emergency">Emergency</option>
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>
              </div>

              {/* Date From */}
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                  From Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 font-medium text-slate-900 focus:ring-2 focus:ring-blue-900 focus:bg-white outline-hidden"
                />
              </div>

              {/* Date To */}
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1">
                  To Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg p-2.5 font-medium text-slate-900 focus:ring-2 focus:ring-blue-900 focus:bg-white outline-hidden"
                />
              </div>
            </div>

            {/* Search Input & Action Buttons */}
            <div className="flex flex-col md:flex-row items-center gap-3 pt-2">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search by title, description, complaint ID (e.g. GVMC-2026-89412), or department..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-lg pl-9 pr-3 py-2.5 font-medium text-slate-900 focus:ring-2 focus:ring-blue-900 focus:bg-white outline-hidden"
                />
              </div>

              <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
                <button
                  type="submit"
                  className="flex-1 md:flex-none px-5 py-2.5 bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs rounded-lg shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Filter className="w-3.5 h-3.5 text-amber-400" />
                  Apply Filters
                </button>

                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="flex-1 md:flex-none px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-lg transition-all cursor-pointer"
                >
                  Reset
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* NOTIFICATION LIST SECTION */}
        <div className="bg-white rounded-xl border border-slate-300 shadow-2xs overflow-hidden">
          {/* List Header */}
          <div className="bg-slate-50 border-b border-slate-300 px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={notifications.length > 0 && selectedIds.length === notifications.length}
                onChange={handleSelectAll}
                className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                title="Select all on page"
              />
              <span className="text-xs font-black uppercase tracking-wider text-slate-800">
                Notification Feed ({notifications.length})
              </span>
            </div>

            <div className="text-xs text-slate-500 font-medium">
              Click any notification for full details
            </div>
          </div>

          {/* Loading Indicator */}
          {loading && (
            <div className="p-12 text-center space-y-3">
              <RefreshCw className="w-8 h-8 text-blue-900 animate-spin mx-auto" />
              <p className="text-xs font-bold text-slate-600">Loading CCMS Citizen Notifications...</p>
            </div>
          )}

          {/* Error Message */}
          {!loading && error && (
            <div className="p-8 text-center bg-rose-50 border-b border-rose-200 text-rose-800 space-y-2">
              <AlertTriangle className="w-8 h-8 text-rose-600 mx-auto" />
              <div className="text-sm font-bold">{error}</div>
              <button
                onClick={() => fetchNotifications()}
                className="px-4 py-1.5 bg-rose-600 text-white text-xs font-bold rounded cursor-pointer"
              >
                Retry
              </button>
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && notifications.length === 0 && (
            <div className="p-12 sm:p-16 text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-amber-50 rounded-full border-2 border-amber-300 flex items-center justify-center text-amber-700 shadow-inner">
                <BellOff className="w-10 h-10" />
              </div>

              <div className="max-w-md mx-auto space-y-2">
                <h3 className="text-lg font-black text-slate-900">No notifications available.</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  You currently have no notifications matching your active filter criteria. Check back later for real-time complaint SLA alerts, field inspector dispatch notices, and official GVMC announcements.
                </p>
              </div>

              {(typeFilter !== 'All' || statusFilter !== 'All' || priorityFilter !== 'All' || searchQuery) && (
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs rounded-lg transition-all cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                  Clear All Filters
                </button>
              )}
            </div>
          )}

          {/* NOTIFICATION CARDS LIST */}
          {!loading && !error && notifications.length > 0 && (
            <div className="divide-y divide-slate-200">
              {notifications.map(item => {
                const theme = getCategoryTheme(item.type);
                const CategoryIcon = theme.icon;
                const isSelected = selectedIds.includes(item.notification_id);

                return (
                  <div
                    key={item.notification_id}
                    onClick={() => setSelectedNotification(item)}
                    className={`p-4 sm:p-5 transition-all hover:bg-slate-50/80 cursor-pointer flex flex-col md:flex-row md:items-start justify-between gap-4 ${
                      !item.is_read ? 'bg-amber-50/20 font-medium' : 'bg-white'
                    } ${theme.border}`}
                  >
                    <div className="flex items-start gap-3.5 flex-1">
                      {/* Selection Checkbox */}
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={e => handleToggleSelect(item.notification_id, e)}
                        onClick={e => e.stopPropagation()}
                        className="mt-1 w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer shrink-0"
                      />

                      {/* Icon */}
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${theme.iconBg}`}>
                        <CategoryIcon className="w-5 h-5" />
                      </div>

                      {/* Main Info */}
                      <div className="space-y-1.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-extrabold border ${theme.badgeBg}`}>
                            {item.type}
                          </span>

                          {getPriorityBadge(item.priority)}

                          {!item.is_read ? (
                            <span className="px-2 py-0.5 rounded text-[10px] font-black bg-blue-900 text-amber-300 flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
                              UNREAD
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                              Read
                            </span>
                          )}

                          {item.department && (
                            <span className="text-[11px] text-slate-500 font-semibold flex items-center gap-1">
                              <Building2 className="w-3 h-3 text-slate-400" />
                              {item.department}
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                          {item.title}
                        </h4>

                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {item.message}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-500 font-medium">
                          {item.related_complaint_id && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onNavigateToTrack) onNavigateToTrack(item.related_complaint_id);
                              }}
                              className="text-blue-900 hover:text-blue-950 hover:underline font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-200 flex items-center gap-1 text-[11px]"
                            >
                              <FileText className="w-3 h-3 text-amber-600" />
                              Complaint ID: #{item.related_complaint_id}
                            </button>
                          )}

                          <span className="flex items-center gap-1 text-[11px] text-slate-500">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {formatDate(item.created_at)} ({formatRelativeTime(item.created_at)})
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Card Actions */}
                    <div className="flex items-center gap-2 shrink-0 md:self-center border-t md:border-t-0 pt-3 md:pt-0 border-slate-200">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedNotification(item);
                        }}
                        className="px-3 py-1.5 bg-blue-950 hover:bg-blue-900 text-white text-xs font-bold rounded transition-all cursor-pointer flex items-center gap-1"
                      >
                        View Details
                        <ArrowRight className="w-3 h-3 text-amber-400" />
                      </button>

                      <button
                        onClick={(e) => handleToggleReadStatus(item.notification_id, item.is_read, e)}
                        className={`px-2.5 py-1.5 text-xs font-bold rounded border transition-all cursor-pointer ${
                          item.is_read
                            ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                            : 'bg-amber-100 hover:bg-amber-200 text-amber-900 border-amber-300'
                        }`}
                        title={item.is_read ? 'Mark as Unread' : 'Mark as Read'}
                      >
                        {item.is_read ? 'Unread' : 'Mark Read'}
                      </button>

                      <button
                        onClick={(e) => handleDeleteSingle(item.notification_id, e)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-all cursor-pointer"
                        title="Delete Notification"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* NOTIFICATION DETAILS MODAL DIALOG */}
      {selectedNotification && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-300 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="bg-blue-950 text-white p-5 rounded-t-2xl flex items-center justify-between border-b border-blue-900">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                  <Bell className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                    GVMC Official Citizen Notification
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {selectedNotification.notification_id}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setSelectedNotification(null)}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-blue-900 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-xs font-black bg-blue-100 text-blue-900 border border-blue-300">
                  {selectedNotification.type}
                </span>

                {getPriorityBadge(selectedNotification.priority)}

                <span className="text-xs text-slate-500 font-medium ml-auto flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {formatDate(selectedNotification.created_at)}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-slate-900 mb-2">
                  {selectedNotification.title}
                </h2>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-800 leading-relaxed font-medium">
                  {selectedNotification.message}
                </div>
              </div>

              {/* Department & Complaint References */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="bg-blue-50/60 p-3 rounded-lg border border-blue-200">
                  <div className="text-[10px] font-extrabold uppercase text-blue-900">Responsible Department</div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">
                    {selectedNotification.department || 'GVMC Municipal Administration'}
                  </div>
                </div>

                <div className="bg-amber-50/60 p-3 rounded-lg border border-amber-200">
                  <div className="text-[10px] font-extrabold uppercase text-amber-900">Related Complaint ID</div>
                  <div className="text-xs font-bold text-slate-900 mt-0.5">
                    {selectedNotification.related_complaint_id ? `#${selectedNotification.related_complaint_id}` : 'N/A (General Notice)'}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                {selectedNotification.related_complaint_id ? (
                  <button
                    onClick={() => {
                      const id = selectedNotification.related_complaint_id;
                      setSelectedNotification(null);
                      if (onNavigateToTrack) onNavigateToTrack(id);
                    }}
                    className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-lg shadow-2xs transition-all cursor-pointer flex items-center gap-2"
                  >
                    <FileText className="w-4 h-4 text-slate-950" />
                    Track Complaint #{selectedNotification.related_complaint_id}
                  </button>
                ) : (
                  <div></div>
                )}

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleReadStatus(selectedNotification.notification_id, selectedNotification.is_read)}
                    className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-lg transition-all cursor-pointer"
                  >
                    {selectedNotification.is_read ? 'Mark as Unread' : 'Mark as Read'}
                  </button>

                  <button
                    onClick={() => setSelectedNotification(null)}
                    className="px-5 py-2.5 bg-blue-950 hover:bg-blue-900 text-white text-xs font-bold rounded-lg cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NOTIFICATION SETTINGS PANEL MODAL */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-300 max-w-xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="bg-blue-950 text-white p-5 rounded-t-2xl flex items-center justify-between border-b border-blue-900">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                  <SlidersHorizontal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    Citizen Notification Preferences
                  </h3>
                  <p className="text-xs text-slate-300">
                    Configure official alert channels and event categories
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsSettingsOpen(false)}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-blue-900 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Notification Channels */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-2 flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-blue-900" />
                  Alert Delivery Channels
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-all cursor-pointer">
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-blue-900" />
                      <div>
                        <div className="text-xs font-bold text-slate-900">Email Alerts</div>
                        <div className="text-[10px] text-slate-500">Official email inbox</div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={preferences.channels.email}
                      onChange={e =>
                        setPreferences(p => ({
                          ...p,
                          channels: { ...p.channels, email: e.target.checked }
                        }))
                      }
                      className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-all cursor-pointer">
                    <div className="flex items-center gap-2.5">
                      <MessageSquare className="w-4 h-4 text-blue-900" />
                      <div>
                        <div className="text-xs font-bold text-slate-900">SMS Alerts</div>
                        <div className="text-[10px] text-slate-500">Registered mobile number</div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={preferences.channels.sms}
                      onChange={e =>
                        setPreferences(p => ({
                          ...p,
                          channels: { ...p.channels, sms: e.target.checked }
                        }))
                      }
                      className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-all cursor-pointer">
                    <div className="flex items-center gap-2.5">
                      <Smartphone className="w-4 h-4 text-emerald-600" />
                      <div>
                        <div className="text-xs font-bold text-slate-900">WhatsApp Business</div>
                        <div className="text-[10px] text-slate-500">GVMC Bot +91 98480 22334</div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={preferences.channels.whatsapp}
                      onChange={e =>
                        setPreferences(p => ({
                          ...p,
                          channels: { ...p.channels, whatsapp: e.target.checked }
                        }))
                      }
                      className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-all cursor-pointer">
                    <div className="flex items-center gap-2.5">
                      <Bell className="w-4 h-4 text-amber-600" />
                      <div>
                        <div className="text-xs font-bold text-slate-900">Push Notifications</div>
                        <div className="text-[10px] text-slate-500">Web & Mobile app</div>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={preferences.channels.push}
                      onChange={e =>
                        setPreferences(p => ({
                          ...p,
                          channels: { ...p.channels, push: e.target.checked }
                        }))
                      }
                      className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* Category Subscriptions */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 border-b border-slate-200 pb-2 flex items-center gap-1.5">
                  <Bell className="w-4 h-4 text-amber-600" />
                  Category Subscriptions
                </h4>

                <div className="space-y-2">
                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-all cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-slate-900">Complaint Status & Field Officer Progress</div>
                      <div className="text-[11px] text-slate-500">Work orders, officer assignment, site inspections, and resolution updates</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={preferences.categories.complaintUpdates}
                      onChange={e =>
                        setPreferences(p => ({
                          ...p,
                          categories: { ...p.categories, complaintUpdates: e.target.checked }
                        }))
                      }
                      className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-all cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-slate-900">Government Announcements & Tax Notices</div>
                      <div className="text-[11px] text-slate-500">Property tax rebates, ward council decisions, and public notices</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={preferences.categories.governmentAnnouncements}
                      onChange={e =>
                        setPreferences(p => ({
                          ...p,
                          categories: { ...p.categories, governmentAnnouncements: e.target.checked }
                        }))
                      }
                      className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-all cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-slate-900">Emergency & Disaster Management Alerts</div>
                      <div className="text-[11px] text-slate-500">Heavy rainfall warnings, cyclone advisories, and emergency dewatering deployment</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={preferences.categories.emergencyAlerts}
                      onChange={e =>
                        setPreferences(p => ({
                          ...p,
                          categories: { ...p.categories, emergencyAlerts: e.target.checked }
                        }))
                      }
                      className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-all cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-slate-900">Statutory SLA Milestone Reminders</div>
                      <div className="text-[11px] text-slate-500">Automatic alerts when Citizen Charter resolution deadline is approaching</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={preferences.categories.slaReminders}
                      onChange={e =>
                        setPreferences(p => ({
                          ...p,
                          categories: { ...p.categories, slaReminders: e.target.checked }
                        }))
                      }
                      className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition-all cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-slate-900">Citizen Charter Directory Gazette Revisions</div>
                      <div className="text-[11px] text-slate-500">Updates to statutory SLA hours, fee structures, and designated appellate officers</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={preferences.categories.charterUpdates}
                      onChange={e =>
                        setPreferences(p => ({
                          ...p,
                          categories: { ...p.categories, charterUpdates: e.target.checked }
                        }))
                      }
                      className="w-4 h-4 text-blue-900 border-slate-300 rounded cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold rounded-lg cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSaveSettings}
                  disabled={savingSettings}
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black rounded-lg shadow-2xs cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
                >
                  {savingSettings ? 'Saving...' : 'Save Preferences'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
