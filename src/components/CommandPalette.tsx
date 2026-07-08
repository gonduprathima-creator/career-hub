import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, FolderGit2, Award, FileText, Compass, Sparkles, BookOpenCheck, ArrowRight, CornerDownLeft } from 'lucide-react';
import { useCareer } from '../context/CareerContext';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (viewId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose, onNavigate }) => {
  const { state } = useCareer();
  const [search, setSearch] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // wait, handled by parent
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSearch('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter items based on search query
  const query = search.toLowerCase().trim();

  const projects = query === '' ? [] : state.projects.filter(p =>
    p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.techStack.some(t => t.toLowerCase().includes(query))
  ).map(p => ({ id: p.id, title: p.name, desc: p.description, type: 'project' as const, view: 'projects' }));

  const certificates = query === '' ? [] : state.certificates.filter(c =>
    c.title.toLowerCase().includes(query) || c.organization.toLowerCase().includes(query)
  ).map(c => ({ id: c.id, title: c.title, desc: c.organization, type: 'certificate' as const, view: 'certificates' }));

  const resumes = query === '' ? [] : state.resumes.filter(r =>
    r.name.toLowerCase().includes(query) || r.targetRole.toLowerCase().includes(query)
  ).map(r => ({ id: r.id, title: r.name, desc: r.targetRole, type: 'resume' as const, view: 'resumes' }));

  const skills = query === '' ? [] : state.skills.filter(s =>
    s.name.toLowerCase().includes(query) || s.category.toLowerCase().includes(query)
  ).map(s => ({ id: s.id, title: s.name, desc: `${s.category} • ${s.level} (${s.percentage}%)`, type: 'skill' as const, view: 'skills' }));

  const notes = query === '' ? [] : state.notes.filter(n =>
    n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query)
  ).map(n => ({ id: n.id, title: n.title, desc: n.category, type: 'note' as const, view: 'notes' }));

  const achievements = query === '' ? [] : state.achievements.filter(a =>
    a.title.toLowerCase().includes(query) || a.organization.toLowerCase().includes(query)
  ).map(a => ({ id: a.id, title: a.title, desc: `${a.type} • ${a.organization}`, type: 'achievement' as const, view: 'achievements' }));

  const results = [...projects, ...certificates, ...resumes, ...skills, ...notes, ...achievements];

  // Default quick action paths if no search query
  const quickActions = [
    { title: 'Go to Resume Vault', desc: 'Optimize ATS Resume, compare versions', view: 'resumes', icon: FileText },
    { title: 'View Projects Grid', desc: 'Manage tech stack and live site links', view: 'projects', icon: FolderGit2 },
    { title: 'Check Skills Matrix', desc: 'Beautiful levels and soft skills tracker', view: 'skills', icon: Sparkles },
    { title: 'Open Scribble Notes', desc: 'Placement preparation and custom cheat sheets', view: 'notes', icon: Compass },
    { title: 'Review Certificate Vault', desc: 'Your cloud and analytical validation credentials', view: 'certificates', icon: Award },
  ];

  const handleSelect = (viewId: string) => {
    onNavigate(viewId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Dialog box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: -20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl flex flex-col max-h-[500px]"
      >
        {/* Search header */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-zinc-800">
          <Search className="w-5 h-5 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type to search projects, resumes, skills, notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-white text-base focus:outline-none w-full placeholder-zinc-500"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 text-xs text-zinc-500 bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700 select-none">
            ESC
          </kbd>
        </div>

        {/* Content body */}
        <div className="flex-1 overflow-y-auto p-2">
          {search.trim() === '' ? (
            <div>
              <div className="px-3 py-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                Quick Navigation
              </div>
              <div className="space-y-1">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelect(action.view)}
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-zinc-800/60 text-left transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-zinc-800 text-zinc-300 rounded-lg group-hover:bg-zinc-700 transition-colors">
                        <action.icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white group-hover:text-violet-400 transition-colors">
                          {action.title}
                        </div>
                        <div className="text-xs text-zinc-500">
                          {action.desc}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="px-3 py-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider flex justify-between">
                <span>Search Results ({results.length})</span>
                <span className="flex items-center gap-1">
                  press <CornerDownLeft className="w-3 h-3" /> to navigate
                </span>
              </div>

              {results.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 text-sm">
                  No matching results found for "<span className="text-zinc-300 font-medium">{search}</span>"
                </div>
              ) : (
                <div className="space-y-1">
                  {results.map((item) => (
                    <button
                      key={`${item.type}-${item.id}`}
                      onClick={() => handleSelect(item.view)}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-zinc-800/60 text-left transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 bg-zinc-800 text-zinc-300 rounded-lg group-hover:bg-zinc-700 shrink-0">
                          {item.type === 'project' && <FolderGit2 className="w-4 h-4 text-blue-400" />}
                          {item.type === 'certificate' && <Award className="w-4 h-4 text-amber-400" />}
                          {item.type === 'resume' && <FileText className="w-4 h-4 text-emerald-400" />}
                          {item.type === 'skill' && <Sparkles className="w-4 h-4 text-violet-400" />}
                          {item.type === 'note' && <BookOpenCheck className="w-4 h-4 text-sky-400" />}
                          {item.type === 'achievement' && <Award className="w-4 h-4 text-rose-400" />}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-white truncate group-hover:text-violet-400 transition-colors">
                            {item.title}
                          </div>
                          <div className="text-xs text-zinc-500 truncate">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded border border-zinc-700/50 uppercase tracking-wider group-hover:bg-zinc-700 transition-colors">
                        {item.type}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Command palette footer */}
        <div className="px-4 py-3 bg-zinc-950/80 border-t border-zinc-800 flex justify-between text-xs text-zinc-500">
          <div className="flex gap-4">
            <span>↑↓ to navigate</span>
            <span>↵ to select</span>
          </div>
          <span>ctrl/cmd + k to close</span>
        </div>
      </motion.div>
    </div>
  );
};
