import React, { useState } from 'react';
import { CareerProvider } from './context/CareerContext';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { ResumeView } from './components/ResumeView';
import { CertificateView } from './components/CertificateView';
import { ProjectView } from './components/ProjectView';
import { PortfolioView } from './components/PortfolioView';
import { InternshipView } from './components/InternshipView';
import { SkillsView } from './components/SkillsView';
import { AchievementsView } from './components/AchievementsView';
import { NotesView } from './components/NotesView';
import { ResourcesView } from './components/ResourcesView';
import { SettingsView } from './components/SettingsView';
import { CommandPalette } from './components/CommandPalette';
import { ToastContainer, ToastMessage } from './components/NotificationToast';
import { Search, User, Compass, Star, FileText } from 'lucide-react';

function CareerHubApp() {
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  
  // Custom toast notification states
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, text, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Render correct dashboard visual viewport
  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView onNavigate={setActiveView} addToast={addToast} />;
      case 'resumes':
        return <ResumeView addToast={addToast} />;
      case 'certificates':
        return <CertificateView addToast={addToast} />;
      case 'projects':
        return <ProjectView addToast={addToast} />;
      case 'portfolio':
        return <PortfolioView addToast={addToast} />;
      case 'internships':
        return <InternshipView addToast={addToast} />;
      case 'skills':
        return <SkillsView addToast={addToast} />;
      case 'achievements':
        return <AchievementsView addToast={addToast} />;
      case 'notes':
        return <NotesView addToast={addToast} />;
      case 'resources':
        return <ResourcesView addToast={addToast} />;
      case 'settings':
        return <SettingsView addToast={addToast} />;
      default:
        return <DashboardView onNavigate={setActiveView} addToast={addToast} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans flex overflow-hidden">
      {/* Dynamic Toast System */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Persistent Collage Navigation Sidebar */}
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />

      {/* Main body fluid viewport */}
      <div
        className={`flex-1 flex flex-col min-w-0 min-h-screen transition-all duration-300 ${
          isSidebarCollapsed ? 'pl-20' : 'pl-64'
        }`}
      >
        {/* Sticky Global Top Header */}
        <header className="sticky top-0 z-30 h-16 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 px-6 flex items-center justify-between">
          {/* Spotlight cmd+k trigger search */}
          <button
            onClick={() => setIsCommandPaletteOpen(true)}
            className="w-full max-w-xs bg-zinc-900 border border-zinc-800 text-zinc-500 hover:text-zinc-400 pl-4 pr-3 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4" /> Search CareerHub (projects, resumes)...
            </span>
            <kbd className="hidden sm:inline-flex items-center gap-1 text-[10px] text-zinc-500 bg-zinc-950 px-1.5 py-0.5 rounded border border-zinc-800 font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Quick status details */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveView('resources')}
              className="p-1.5 hover:bg-zinc-900 border border-transparent hover:border-zinc-800 text-zinc-400 hover:text-white rounded-lg cursor-pointer transition-colors hidden sm:block"
              title="Explore resources"
            >
              <Compass className="w-4.5 h-4.5" />
            </button>

            <button
              onClick={() => setActiveView('settings')}
              className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors cursor-pointer border border-zinc-900 hover:border-zinc-800 bg-zinc-950 px-3 py-1.5 rounded-xl text-xs font-bold"
            >
              <User className="w-4 h-4 text-violet-400" />
              <span className="hidden sm:inline">Prathima Gondu</span>
            </button>
          </div>
        </header>

        {/* Dynamic viewport stage */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>

      {/* Floating command palette overlay search */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={setActiveView}
      />
    </div>
  );
}

export default function App() {
  return (
    <CareerProvider>
      <CareerHubApp />
    </CareerProvider>
  );
}
