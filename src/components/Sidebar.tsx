import React from 'react';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  FileText,
  Award,
  FolderGit2,
  ExternalLink,
  Briefcase,
  Sparkles,
  History,
  BookOpenCheck,
  Compass,
  Settings,
  ChevronLeft,
  ChevronRight,
  User,
  LogOut,
  Zap
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';

interface SidebarProps {
  activeView: string;
  onSelectView: (view: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  isCollapsed,
  setIsCollapsed,
}) => {
  const { state } = useCareer();

  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'resumes', name: 'Resume Vault', icon: FileText, count: state.resumes.length },
    { id: 'certificates', name: 'Certificate Vault', icon: Award, count: state.certificates.length },
    { id: 'projects', name: 'Projects Hub', icon: FolderGit2, count: state.projects.length },
    { id: 'portfolio', name: 'Coding Dashboard', icon: ExternalLink },
    { id: 'internships', name: 'Internships', icon: Briefcase },
    { id: 'skills', name: 'Skills Matrix', icon: Sparkles },
    { id: 'achievements', name: 'Achievements', icon: History },
    { id: 'notes', name: 'Scribble Pad', icon: BookOpenCheck },
    { id: 'resources', name: 'Resources', icon: Compass },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 z-40 h-screen bg-zinc-950 border-r border-zinc-900 flex flex-col justify-between transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between p-4 border-b border-zinc-900">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center shrink-0 shadow-lg shadow-violet-600/30">
              <Zap className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-lg font-bold text-white tracking-tight"
              >
                CareerHub
              </motion.span>
            )}
          </div>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation list */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectView(item.id)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-all duration-200 cursor-pointer group ${
                  isActive
                    ? 'bg-violet-600 text-white font-medium shadow-md shadow-violet-600/10'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <Icon
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? 'text-white' : 'text-zinc-400 group-hover:text-violet-400'
                    }`}
                  />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-sm truncate"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </div>

                {!isCollapsed && item.count !== undefined && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-violet-700 text-violet-100' : 'bg-zinc-900 text-zinc-500'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer User Info */}
      <div className="p-4 border-t border-zinc-900">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 text-white">
            <User className="w-4 h-4 text-violet-400" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-white truncate">Prathima Gondu</div>
              <div className="text-xs text-zinc-500 truncate">SDE Aspirant</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
