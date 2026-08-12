import React from 'react';
import { Grievance } from '../../types/ccms';
import { ReportsAndAnalytics } from './ReportsAndAnalytics';

interface CommissionerDashboardProps {
  grievances: Grievance[];
  onOpenAiAdvisor: () => void;
}

export const CommissionerDashboard: React.FC<CommissionerDashboardProps> = () => {
  return <ReportsAndAnalytics />;
};

