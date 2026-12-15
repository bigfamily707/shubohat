/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { UtilityRibbon } from './components/UtilityRibbon';
import { Footer } from './components/Footer';
import { UserSpaceModal } from './components/UserSpaceModal';
import { HomeView } from './components/HomeView';
import { EncyclopediaView } from './components/EncyclopediaView';
import { ArticleReaderView } from './components/ArticleReaderView';
import { TopicHubView } from './components/TopicHubView';
import { ArgumentExplorerView } from './components/ArgumentExplorerView';
import { ComparativeReligionView } from './components/ComparativeReligionView';
import { SciencePhilosophyView } from './components/SciencePhilosophyView';
import { QuestionJourneyView } from './components/QuestionJourneyView';
import { AiAssistantView } from './components/AiAssistantView';
import { LibrarySourcesView } from './components/LibrarySourcesView';
import { AskAndCommunityView } from './components/AskAndCommunityView';
import { AdminDashboardView } from './components/AdminDashboardView';

const PlatformShell: React.FC = () => {
  const { route } = usePlatform();

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomeView />;
      case 'encyclopedia':
        return <EncyclopediaView />;
      case 'article':
        return <ArticleReaderView />;
      case 'topic':
        return <TopicHubView />;
      case 'explorer':
        return <ArgumentExplorerView />;
      case 'comparative':
        return <ComparativeReligionView />;
      case 'science':
        return <SciencePhilosophyView />;
      case 'journey':
        return <QuestionJourneyView />;
      case 'assistant':
        return <AiAssistantView />;
      case 'library':
        return <LibrarySourcesView />;
      case 'ask':
        return <AskAndCommunityView />;
      case 'admin':
        return <AdminDashboardView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F2E9] text-[#101D2A] dark:bg-[#101D2A] dark:text-[#F6F2E9] transition-colors">
      <Navbar />
      <UtilityRibbon />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <UserSpaceModal />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <PlatformProvider>
        <PlatformShell />
      </PlatformProvider>
    </ErrorBoundary>
  );
}
