import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Settings,
  User,
  ShieldAlert,
  Database,
  Palette,
  FileCheck,
  CheckCircle,
  HelpCircle,
  Sparkles,
  Download,
  Upload,
  RefreshCw
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';

interface SettingsViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ addToast }) => {
  const { state, exportBackup, importBackup } = useCareer();

  // Profile states
  const [name, setName] = useState('Prathima Gondu');
  const [role, setRole] = useState('SDE Aspirant & Software Engineering Student');
  const [university, setUniversity] = useState('Vellore Institute of Technology (VIT)');
  const [accent, setAccent] = useState<'violet' | 'emerald' | 'blue' | 'rose'>('violet');

  // Trigger JSON state export backup
  const handleExport = () => {
    try {
      const dataStr = exportBackup();
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

      const exportFileDefaultName = `careerhub_backup_${new Date().toISOString().split('T')[0]}.json`;

      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();

      addToast('Local state backup compiled and downloaded successfully!', 'success');
    } catch (e) {
      addToast('Error generating state backup.', 'error');
    }
  };

  // Import JSON backup
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files.length > 0) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const target = event.target?.result;
          if (typeof target === 'string') {
            const success = importBackup(target);
            if (success) {
              addToast('CareerHub state restored successfully. Refreshing view...', 'success');
              setTimeout(() => {
                window.location.reload();
              }, 1000);
            } else {
              addToast('Failed to parse backup. Invalid schema.', 'error');
            }
          }
        } catch (err) {
          addToast('Could not load backup file.', 'error');
        }
      };
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('Student profile details updated successfully!', 'success');
  };

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Settings className="text-zinc-400 w-8 h-8" /> CareerHub Settings
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Manage your personal student portfolio metadata, select application accents, and backup local storage databases.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Profile configuration */}
        <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-3 flex items-center gap-2">
            <User className="w-5 h-5 text-violet-400" /> Student Profile Details
          </h3>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Full Student Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Target Role Target</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-zinc-400 text-xs font-bold block mb-1">University / Institute</label>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-violet-500"
                required
              />
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer shadow-lg shadow-violet-600/15"
              >
                Save Profile
              </button>
            </div>
          </form>
        </div>

        {/* Database backup & accents sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {/* Theme accent picker */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 shadow-xl space-y-4">
            <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
              <Palette className="w-4.5 h-4.5 text-violet-400" /> App Styling Theme
            </h3>

            <div>
              <span className="text-zinc-500 text-xs font-medium block mb-2">Accent Highlight Color</span>
              <div className="flex gap-2.5">
                <button
                  onClick={() => {
                    setAccent('violet');
                    addToast('Accent color set to Indigo-Violet!', 'info');
                  }}
                  className={`w-8 h-8 rounded-full bg-violet-600 border-2 transition-transform cursor-pointer ${accent === 'violet' ? 'border-white scale-110' : 'border-transparent'}`}
                  title="Violet Theme"
                />
                <button
                  onClick={() => {
                    setAccent('emerald');
                    addToast('Accent color set to Emerald-Green!', 'info');
                  }}
                  className={`w-8 h-8 rounded-full bg-emerald-600 border-2 transition-transform cursor-pointer ${accent === 'emerald' ? 'border-white scale-110' : 'border-transparent'}`}
                  title="Emerald Theme"
                />
                <button
                  onClick={() => {
                    setAccent('blue');
                    addToast('Accent color set to Sky-Blue!', 'info');
                  }}
                  className={`w-8 h-8 rounded-full bg-blue-600 border-2 transition-transform cursor-pointer ${accent === 'blue' ? 'border-white scale-110' : 'border-transparent'}`}
                  title="Blue Theme"
                />
                <button
                  onClick={() => {
                    setAccent('rose');
                    addToast('Accent color set to Rose-Pink!', 'info');
                  }}
                  className={`w-8 h-8 rounded-full bg-rose-600 border-2 transition-transform cursor-pointer ${accent === 'rose' ? 'border-white scale-110' : 'border-transparent'}`}
                  title="Rose Theme"
                />
              </div>
            </div>

            <div>
              <span className="text-zinc-500 text-xs font-medium block mb-1">Visual Mode</span>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Defaulting to the eye-safe Slate-Dark high contrast theme, designed for student software portfolios.
              </p>
            </div>
          </div>

          {/* Local state backup card */}
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 shadow-xl space-y-4">
            <h3 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
              <Database className="w-4.5 h-4.5 text-emerald-400" /> Database Backup Manager
            </h3>

            <p className="text-zinc-500 text-xs leading-relaxed">
              Export all local projects, certificates, optimized resumes, and timeline milestones into a raw JSON format.
            </p>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleExport}
                className="w-full py-2.5 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4 text-emerald-400" /> Export Backup File
              </button>

              <div className="relative">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                />
                <button
                  type="button"
                  className="w-full py-2.5 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 pointer-events-none"
                >
                  <Upload className="w-4 h-4 text-violet-400" /> Import JSON Restore
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
