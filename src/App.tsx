/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserRole, Grievance } from './types/ccms';
import { UserProfile } from './types/auth';
import { MOCK_GRIEVANCES } from './data/gvmcData';
import { DEMO_USERS } from './data/demoUsers';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { LandingPage } from './components/landing/LandingPage';
import { LoginPage } from './components/auth/LoginPage';
import { CitizenPortal } from './components/citizen/CitizenPortal';
import { TrackGrievance } from './components/citizen/TrackGrievance';
import { CitizenCharterDirectory } from './components/citizen/CitizenCharterDirectory';
import { CitizenProfile } from './components/citizen/CitizenProfile';
import { CitizenNotifications } from './components/citizen/CitizenNotifications';
import { HelpFAQ } from './components/common/HelpFAQ';
import { NotFoundPage } from './components/common/NotFoundPage';
import { SettingsModule } from './components/settings/SettingsModule';
import { OfficerDashboard } from './components/officer/OfficerDashboard';
import { OfficerProfileModule } from './components/officer/OfficerProfileModule';
import { SupervisorDashboard } from './components/supervisor/SupervisorDashboard';
import { SupervisorProfileModule } from './components/supervisor/SupervisorProfileModule';
import { CommissionerDashboard } from './components/commissioner/CommissionerDashboard';
import { DepartmentPerformanceModule } from './components/commissioner/DepartmentPerformanceModule';
import { EarlyWarningDashboard } from './components/warning/EarlyWarningDashboard';
import { DynamicSlaRiskDashboard } from './components/risk/DynamicSlaRiskDashboard';
import { DynamicDepartmentHealthDashboard } from './components/health/DepartmentHealthDashboard';
import { OfficerEfficiencyDashboard } from './components/efficiency/OfficerEfficiencyDashboard';
import { AIAdvisorModal } from './components/ai/AIAdvisorModal';
import { ShieldCheck, UserCheck, AlertCircle, ArrowLeft, LogOut, Lock } from 'lucide-react';

interface RouteRenderProps {
  currentUser: UserProfile | null;
  grievances: Grievance[];
  initialSearchId: string;
  onRegisterGrievance: (newRecord: Grievance) => void;
  onNavigateToTrack: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
  onAddFeedback: (id: string, rating: number, feedback: string) => void;
  onUpdateStatus: (id: string, newStatus: Grievance['status'], notes: string, proofPhotoUrl?: string) => void;
  onReassignOfficer: (id: string, newOfficerName: string, newOfficerRole: string) => void;
  onOpenAiAdvisor: () => void;
}

interface RoleRouteConfig {
  defaultTab: string;
  allowedTabs: string[];
  views: Record<string, (props: RouteRenderProps) => React.ReactNode>;
}

// Declarative Role-Based Routing Matrix
const ROLE_ROUTES: Record<UserRole, RoleRouteConfig> = {
  citizen: {
    defaultTab: 'portal',
    allowedTabs: ['portal', 'dashboard', 'track', 'charter', 'profile', 'notifications', 'settings', 'faq', '404'],
    views: {
      portal: (props) => (
        <CitizenPortal
          currentUser={props.currentUser}
          onRegisterGrievance={props.onRegisterGrievance}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      dashboard: (props) => (
        <CitizenPortal
          currentUser={props.currentUser}
          onRegisterGrievance={props.onRegisterGrievance}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      track: (props) => (
        <TrackGrievance
          currentUser={props.currentUser}
          grievances={props.grievances}
          onAddFeedback={props.onAddFeedback}
          initialSearchId={props.initialSearchId}
        />
      ),
      notifications: (props) => (
        <CitizenNotifications
          currentUser={props.currentUser}
          onNavigateToTrack={props.onNavigateToTrack}
          onNavigateToTab={props.onNavigateToTab}
        />
      ),
      charter: () => <CitizenCharterDirectory />,
      profile: (props) => (
        <CitizenProfile
          currentUser={props.currentUser}
          grievances={props.grievances}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      settings: (props) => (
        <SettingsModule
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      faq: (props) => (
        <HelpFAQ
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      '404': (props) => (
        <NotFoundPage
          currentPath={window.location.pathname}
          onNavigateHome={() => props.onNavigateToTab('landing')}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateLogin={() => props.onNavigateToTab('landing')}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
    },
  },
  officer: {
    defaultTab: 'dashboard',
    allowedTabs: ['dashboard', 'early-warning', 'sla-risk', 'officer-profile', 'my-profile', 'settings', '404'],
    views: {
      dashboard: (props) => (
        <OfficerDashboard
          currentUser={props.currentUser}
          grievances={props.grievances}
          onUpdateStatus={props.onUpdateStatus}
        />
      ),
      'early-warning': (props) => (
        <EarlyWarningDashboard
          currentUser={props.currentUser}
          userRole="officer"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'sla-risk': (props) => (
        <DynamicSlaRiskDashboard
          currentUser={props.currentUser}
          userRole="officer"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'officer-profile': (props) => (
        <OfficerProfileModule
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'my-profile': (props) => (
        <OfficerProfileModule
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      charter: () => <CitizenCharterDirectory />,
      settings: (props) => (
        <SettingsModule
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      '404': (props) => (
        <NotFoundPage
          currentPath={window.location.pathname}
          onNavigateHome={() => props.onNavigateToTab('landing')}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateLogin={() => props.onNavigateToTab('landing')}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
    },
  },
  supervisor: {
    defaultTab: 'dashboard',
    allowedTabs: ['dashboard', 'early-warning', 'sla-risk', 'department-health', 'officer-efficiency', 'supervisor-profile', 'my-profile', 'track', 'settings', '404'],
    views: {
      dashboard: (props) => (
        <SupervisorDashboard
          grievances={props.grievances}
          onReassignOfficer={props.onReassignOfficer}
        />
      ),
      'early-warning': (props) => (
        <EarlyWarningDashboard
          currentUser={props.currentUser}
          userRole="supervisor"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'sla-risk': (props) => (
        <DynamicSlaRiskDashboard
          currentUser={props.currentUser}
          userRole="supervisor"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'department-health': (props) => (
        <DynamicDepartmentHealthDashboard
          currentUser={props.currentUser}
          userRole="supervisor"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'officer-efficiency': (props) => (
        <OfficerEfficiencyDashboard
          currentUser={props.currentUser}
          userRole="supervisor"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'supervisor-profile': (props) => (
        <SupervisorProfileModule
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'my-profile': (props) => (
        <SupervisorProfileModule
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      track: (props) => (
        <TrackGrievance
          currentUser={props.currentUser}
          grievances={props.grievances}
          onAddFeedback={props.onAddFeedback}
          initialSearchId={props.initialSearchId}
        />
      ),
      settings: (props) => (
        <SettingsModule
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      '404': (props) => (
        <NotFoundPage
          currentPath={window.location.pathname}
          onNavigateHome={() => props.onNavigateToTab('landing')}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateLogin={() => props.onNavigateToTab('landing')}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
    },
  },
  commissioner: {
    defaultTab: 'dashboard',
    allowedTabs: ['dashboard', 'early-warning', 'sla-risk', 'department-health', 'department-performance', 'officer-efficiency', 'track', 'charter', 'settings', 'faq', '404'],
    views: {
      dashboard: (props) => (
        <CommissionerDashboard
          grievances={props.grievances}
          onOpenAiAdvisor={props.onOpenAiAdvisor}
        />
      ),
      'early-warning': (props) => (
        <EarlyWarningDashboard
          currentUser={props.currentUser}
          userRole="commissioner"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'sla-risk': (props) => (
        <DynamicSlaRiskDashboard
          currentUser={props.currentUser}
          userRole="commissioner"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'department-health': (props) => (
        <DynamicDepartmentHealthDashboard
          currentUser={props.currentUser}
          userRole="commissioner"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'department-performance': (props) => (
        <DepartmentPerformanceModule
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      'officer-efficiency': (props) => (
        <OfficerEfficiencyDashboard
          currentUser={props.currentUser}
          userRole="commissioner"
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      track: (props) => (
        <TrackGrievance
          currentUser={props.currentUser}
          grievances={props.grievances}
          onAddFeedback={props.onAddFeedback}
          initialSearchId={props.initialSearchId}
        />
      ),
      charter: () => <CitizenCharterDirectory />,
      settings: (props) => (
        <SettingsModule
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      faq: (props) => (
        <HelpFAQ
          currentUser={props.currentUser}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
      '404': (props) => (
        <NotFoundPage
          currentPath={window.location.pathname}
          onNavigateHome={() => props.onNavigateToTab('landing')}
          onNavigateToTab={props.onNavigateToTab}
          onNavigateLogin={() => props.onNavigateToTab('landing')}
          onNavigateToTrack={props.onNavigateToTrack}
        />
      ),
    },
  },
};

export default function App() {
  // Navigation & Authentication State
  const [viewMode, setViewMode] = useState<'landing' | 'login' | 'portal' | 'not-found'>('landing');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [activeRole, setActiveRole] = useState<UserRole>('citizen');
  const [targetLoginRole, setTargetLoginRole] = useState<UserRole>('citizen');

  // Active Tab inside authenticated portal
  const [activeTab, setActiveTab] = useState<string>('portal');
  const [language, setLanguage] = useState<'en' | 'te' | 'hi'>('en');
  const [fontSize, setFontSize] = useState<number>(16);

  // Core Grievances State
  const [grievances, setGrievances] = useState<Grievance[]>(MOCK_GRIEVANCES);
  const [initialSearchId, setInitialSearchId] = useState<string>('GVMC-2026-89412');
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState<boolean>(false);

  // Auto-detect invalid route or explicit 404 path in URL
  React.useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    if (
      path.includes('/404') || 
      path.includes('/not-found') || 
      path.includes('/invalid') || 
      path.includes('/error') ||
      path.includes('/page-not-found')
    ) {
      setViewMode('not-found');
    }
  }, []);

  // Authentication Handlers
  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setActiveRole(user.role);
    setViewMode('portal');
    setActiveTab(ROLE_ROUTES[user.role]?.defaultTab || 'portal');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setViewMode('login');
    setActiveTab('portal');
  };

  // Select Role and Navigate to Login Screen
  const handleSelectRoleLogin = (role: UserRole) => {
    setTargetLoginRole(role);
    setViewMode('login');
  };

  // Add new grievance
  const handleRegisterGrievance = (newRecord: Grievance) => {
    setGrievances(prev => [newRecord, ...prev]);

    // Auto-generate notification in backend database
    fetch('/api/notifications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        citizen_id: currentUser?.id || 'USR-CIT-1001',
        title: `Grievance #${newRecord.id} Registered Successfully`,
        message: `Your grievance regarding "${newRecord.subCategory || newRecord.category}" in Ward ${newRecord.wardNo} has been registered under Docket #${newRecord.id}. Designated Statutory SLA resolution timeline is ${newRecord.slaHours} hours.`,
        type: 'Complaint Update',
        priority: newRecord.priority === 'Emergency' ? 'Emergency' : newRecord.priority === 'High' ? 'High' : 'Medium',
        related_complaint_id: newRecord.id,
        department: newRecord.department
      })
    }).catch(err => console.error('Auto notification error:', err));
  };

  // Navigate directly to track view
  const handleNavigateToTrack = (id: string) => {
    setInitialSearchId(id);
    setViewMode('portal');
    setActiveTab('track');
  };

  // Field Officer update status
  const handleUpdateStatus = (
    id: string,
    newStatus: Grievance['status'],
    notes: string,
    proofPhotoUrl?: string
  ) => {
    setGrievances(prev =>
      prev.map(g => {
        if (g.id === id) {
          const nowIso = new Date().toISOString();
          const newTimeline = [
            ...g.timeline,
            {
              id: `TL-${Date.now()}`,
              status: newStatus,
              title: `Status Updated to ${newStatus}`,
              description: notes,
              actor: g.assignedOfficerName,
              actorRole: 'Field Officer',
              timestamp: nowIso,
              proofImageUrl: proofPhotoUrl
            }
          ];

          return {
            ...g,
            status: newStatus,
            resolutionNotes: notes,
            resolutionPhotoUrl: proofPhotoUrl || g.resolutionPhotoUrl,
            timeline: newTimeline
          };
        }
        return g;
      })
    );
  };

  // Zonal Supervisor reassign officer
  const handleReassignOfficer = (
    id: string,
    newOfficerName: string,
    newOfficerRole: string
  ) => {
    setGrievances(prev =>
      prev.map(g => {
        if (g.id === id) {
          const nowIso = new Date().toISOString();
          const newTimeline = [
            ...g.timeline,
            {
              id: `TL-REASSIGN-${Date.now()}`,
              status: g.status,
              title: 'Officer Reassigned by Zonal Supervisor',
              description: `Reassigned from ${g.assignedOfficerName} to ${newOfficerName}`,
              actor: 'Zonal Supervisor',
              actorRole: 'Supervisor',
              timestamp: nowIso
            }
          ];

          return {
            ...g,
            assignedOfficerName: newOfficerName,
            assignedOfficerRole: newOfficerRole,
            timeline: newTimeline
          };
        }
        return g;
      })
    );
  };

  // Citizen submit feedback rating
  const handleAddFeedback = (id: string, rating: number, feedback: string) => {
    setGrievances(prev =>
      prev.map(g => {
        if (g.id === id) {
          return {
            ...g,
            citizenRating: rating,
            citizenFeedback: feedback
          };
        }
        return g;
      })
    );
  };

  // Role Tab Handler
  const handleTabChange = (tab: string) => {
    if (tab === 'ai-advisor') {
      setIsAiAdvisorOpen(true);
      return;
    }
    if (tab === 'landing') {
      setViewMode('landing');
      return;
    }
    if (tab === '404' || tab === 'not-found') {
      setViewMode('not-found');
      return;
    }
    setViewMode('portal');
    setActiveTab(tab);
  };

  // Declarative Role View Resolver
  const renderActiveRoleView = () => {
    // Check if 404 is specifically requested
    if (activeTab === '404' || activeTab === 'not-found') {
      return (
        <NotFoundPage
          currentPath={window.location.pathname}
          onNavigateHome={() => setViewMode('landing')}
          onNavigateToTab={handleTabChange}
          onNavigateLogin={(role) => handleSelectRoleLogin((role as UserRole) || 'citizen')}
          onNavigateToTrack={handleNavigateToTrack}
        />
      );
    }

    // Unauthenticated protection: only public views allowed when not logged in
    if (!currentUser) {
      if (activeTab === 'portal') {
        return (
          <CitizenPortal
            currentUser={currentUser}
            onRegisterGrievance={handleRegisterGrievance}
            onNavigateToTrack={handleNavigateToTrack}
          />
        );
      }
      if (activeTab === 'charter') return <CitizenCharterDirectory />;
      if (activeTab === 'faq') {
        return (
          <HelpFAQ
            currentUser={null}
            onNavigateToTab={handleTabChange}
            onNavigateToTrack={handleNavigateToTrack}
          />
        );
      }
      if (activeTab === 'track') {
        return (
          <TrackGrievance
            currentUser={currentUser}
            grievances={grievances}
            onAddFeedback={handleAddFeedback}
            initialSearchId={initialSearchId}
          />
        );
      }
      return (
        <NotFoundPage
          currentPath={window.location.pathname}
          onNavigateHome={() => setViewMode('landing')}
          onNavigateToTab={handleTabChange}
          onNavigateLogin={(role) => handleSelectRoleLogin((role as UserRole) || 'citizen')}
          onNavigateToTrack={handleNavigateToTrack}
        />
      );
    }

    // Role is strictly locked to currentUser.role
    const userRole = currentUser.role;
    const roleConfig = ROLE_ROUTES[userRole];
    if (!roleConfig) return null;

    const resolvedTab = roleConfig.allowedTabs.includes(activeTab)
      ? activeTab
      : roleConfig.defaultTab;

    const renderView = roleConfig.views[resolvedTab] || roleConfig.views[roleConfig.defaultTab];

    return renderView({
      currentUser,
      grievances,
      initialSearchId,
      onRegisterGrievance: handleRegisterGrievance,
      onNavigateToTrack: handleNavigateToTrack,
      onNavigateToTab: handleTabChange,
      onAddFeedback: handleAddFeedback,
      onUpdateStatus: handleUpdateStatus,
      onReassignOfficer: handleReassignOfficer,
      onOpenAiAdvisor: () => setIsAiAdvisorOpen(true),
    });
  };

  if (viewMode === 'not-found') {
    return (
      <div style={{ fontSize: `${fontSize}px` }}>
        <NotFoundPage
          currentPath={window.location.pathname}
          onNavigateHome={() => setViewMode('landing')}
          onNavigateToTab={handleTabChange}
          onNavigateLogin={(role) => handleSelectRoleLogin((role as UserRole) || 'citizen')}
          onNavigateToTrack={handleNavigateToTrack}
        />
      </div>
    );
  }

  if (viewMode === 'login') {
    return (
      <LoginPage
        initialRole={targetLoginRole}
        onLoginSuccess={(roleStr) => {
          const role = (roleStr as UserRole) || 'citizen';
          const demoUser = DEMO_USERS[role] || DEMO_USERS['citizen'];
          handleLoginSuccess(demoUser);
        }}
        onNeedHelp={() => alert('For login assistance, contact GVMC Helpdesk at support-ccms@gvmc.gov.in or Toll-Free 1800-425-0001.')}
        onBackToLanding={() => setViewMode('landing')}
      />
    );
  }

  if (viewMode === 'landing') {
    return (
      <div style={{ fontSize: `${fontSize}px` }}>
        <LandingPage
          onSelectRoleLogin={handleSelectRoleLogin}
          onOpenPublicCharter={() => {
            setViewMode('portal');
            setActiveTab('charter');
          }}
          onOpenPublicTrack={() => {
            setViewMode('portal');
            setActiveTab('track');
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans"
      style={{ fontSize: `${fontSize}px` }}
    >
      {/* Official Government Header */}
      <Header
        currentUser={currentUser}
        activeRole={activeRole}
        onLogout={handleLogout}
        onNavigateLogin={handleSelectRoleLogin}
        onNavigateLanding={() => setViewMode('landing')}
        language={language}
        onLanguageChange={setLanguage}
        fontSize={fontSize}
        setFontSize={setFontSize}
        activeTab={activeTab}
        setActiveTab={handleTabChange}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-6">
        {/* ROLE-ISOLATED AUTHENTICATED PORTAL */}
        <div className="space-y-6">
          {/* Declaratively Rendered Locked Role View */}
          {renderActiveRoleView()}
        </div>
      </main>

      {/* AI Governance Modal */}
      <AIAdvisorModal
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
      />

      {/* Official Government Footer */}
      <Footer />
    </div>
  );
}
