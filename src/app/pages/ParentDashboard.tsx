import {WorkspaceNav} from "../components/WorkspaceNav";
import {useEffect, useState } from 'react';
import { ParentHomePage } from './ParentHomePage';
import { ParentLearningPage } from './ParentLearningPage';
import { ParentScreenTimePage } from './ParentScreenTimePage';
import { ParentHealthPage } from './ParentHealthPage';
import { ParentSettingsPage } from './ParentSettingsPage';
import { ParentSOSAlert, useFamilyAlert } from '../components/ParentSOSAlert';
import { ParentERPPage } from './ParentERPPage';
import { ParentEmergencyPage } from './ParentEmergencyPage';
import { ParentNotificationsPage } from './ParentNotificationsPage';
import { ParentReportsPage } from './ParentReportsPage';
import { ParentAIChatPage } from './ParentAIChatPage';

import { ParentCommunityPage } from './ParentCommunityPage';
import { GrowthTimelinePage } from './GrowthTimelinePage';

interface ParentDashboardProps {
  onTabChange: (tab: string) => void;
  onLogout: () => void;
  userName?: string | null;
  onNavigateToLocation?: () => void;
  onNavigateToReportCard?: () => void;
}

type ParentPage = 'parent-home' | 'parent-learning' | 'parent-screentime' | 'parent-health' | 'parent-settings' | 'parent-emergency' | 'parent-notifications' | 'parent-erp' | 'parent-reports' | 'parent-chat' | 'parent-community' | 'growth-timeline';

export function ParentDashboard({ onTabChange, onLogout, userName, onNavigateToLocation, onNavigateToReportCard }: ParentDashboardProps) {
  const safety=useFamilyAlert();
  const [currentPage, setCurrentPage] = useState<ParentPage>('parent-home');

  useEffect(()=>{window.scrollTo(0,0)},[currentPage]);
  const handleParentTabChange = (tab: string) => {
    setCurrentPage(tab as ParentPage);
  };

  const handleBackToHome = () => {
    setCurrentPage('parent-home');
  };

  const renderPage = () => {
    // Learning Page
    if (currentPage === 'parent-learning') {
      return (
        <ParentLearningPage
          onTabChange={handleParentTabChange}
          onBack={handleBackToHome}
        />
      );
    }

    // Screen Time & Network Safety Page
    if (currentPage === 'parent-screentime') {
      return (
        <ParentScreenTimePage
          onTabChange={handleParentTabChange}
          onBack={handleBackToHome}
        />
      );
    }

    // Health Page
    if (currentPage === 'parent-health') {
      return (
        <ParentHealthPage
          onTabChange={handleParentTabChange}
          onBack={handleBackToHome}
        />
      );
    }

    // Settings/Profile Page
    if (currentPage === 'parent-settings') {
      return (
        <ParentSettingsPage
          onTabChange={handleParentTabChange}
          onBack={handleBackToHome}
          onLogout={onLogout}
        />
      );
    }

    if (currentPage === 'parent-erp') {
      return <ParentERPPage onTabChange={handleParentTabChange} onBack={handleBackToHome} />;
    }
    
    if (currentPage === 'parent-emergency') {
      return <ParentEmergencyPage {...safety} onBack={handleBackToHome} />;
    }
    
    if (currentPage === 'parent-notifications') {
      return <ParentNotificationsPage onTabChange={handleParentTabChange} onBack={handleBackToHome} />;
    }
    
    if (currentPage === 'parent-reports') {
      return <ParentReportsPage onTabChange={handleParentTabChange} onBack={handleBackToHome} />;
    }
    
    if (currentPage === 'parent-chat') {
      return <ParentAIChatPage onTabChange={handleParentTabChange} onBack={handleBackToHome} userName={userName} />;
    }

    if (currentPage === 'parent-community') {
      return <ParentCommunityPage onBack={handleBackToHome} />;
    }

    if (currentPage === 'growth-timeline') {
      return <GrowthTimelinePage onBack={handleBackToHome} />;
    }

    // Home Page (default)
    return (
      <ParentHomePage
        onTabChange={handleParentTabChange}
        onLogout={onLogout}
        userName={userName}
        onNavigateToLocation={onNavigateToLocation}
        onNavigateToReportCard={onNavigateToReportCard}
      />
    );
  };

  return (
    <div className="kinzo-shell" data-screen={currentPage}>
      {currentPage!=="parent-chat"&&<WorkspaceNav parent active={currentPage} go={handleParentTabChange}/>}
      {currentPage!=="parent-emergency"&&safety.alert?.active&&<ParentSOSAlert childName={safety.alert.childName} onOpen={()=>setCurrentPage("parent-emergency")}/>}
      {renderPage()}
    </div>
  );
}
