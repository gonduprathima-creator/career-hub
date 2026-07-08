import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  FolderGit2,
  Award,
  FileText,
  Briefcase,
  History,
  Compass,
  CheckCircle,
  Plus,
  ArrowUpRight,
  ExternalLink,
  Github,
  Rocket,
  PlusCircle,
  ChevronRight,
  Sparkles,
  RefreshCw,
  Clock
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';

interface DashboardViewProps {
  onNavigate: (viewId: string) => void;
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate, addToast }) => {
  const { state, addGoal, toggleGoal, refreshGitHubStats } = useCareer();
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalDate, setNewGoalDate] = useState('');
  const [isRefreshingGit, setIsRefreshingGit] = useState(false);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    addGoal(newGoalTitle, newGoalDate || new Date().toISOString().split('T')[0]);
    addToast(`Goal "${newGoalTitle}" set successfully!`, 'success');
    setNewGoalTitle('');
    setNewGoalDate('');
  };

  const handleRefreshGit = () => {
    setIsRefreshingGit(true);
    setTimeout(() => {
      refreshGitHubStats();
      setIsRefreshingGit(false);
      addToast('GitHub repository statistics refreshed!', 'success');
    }, 1000);
  };

  // Stats calculation
  const stats = [
    {
      title: 'Total Projects',
      value: state.projects.length,
      desc: `${state.projects.filter(p => p.status === 'Completed').length} Completed`,
      icon: FolderGit2,
      color: 'from-blue-500/20 to-indigo-500/10 border-blue-500/30',
      iconColor: 'text-blue-400',
      view: 'projects',
    },
    {
      title: 'Total Certificates',
      value: state.certificates.length,
      desc: 'Validated Credentials',
      icon: Award,
      color: 'from-amber-500/20 to-orange-500/10 border-amber-500/30',
      iconColor: 'text-amber-400',
      view: 'certificates',
    },
    {
      title: 'Resumes Optimized',
      value: state.resumes.length,
      desc: `${state.resumes.filter(r => r.atsScore && r.atsScore >= 80).length} Standard ATS (80+)`,
      icon: FileText,
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/30',
      iconColor: 'text-emerald-400',
      view: 'resumes',
    },
    {
      title: 'GitHub Repositories',
      value: 14,
      desc: `${state.codingStats.gitHub.contributionsThisYear} contributions`,
      icon: Github,
      color: 'from-zinc-500/20 to-zinc-800/10 border-zinc-700/50',
      iconColor: 'text-zinc-300',
      view: 'portfolio',
    },
    {
      title: 'Internships',
      value: state.internships.length,
      desc: `${state.internships.filter(i => i.status === 'Ongoing').length} Ongoing`,
      icon: Briefcase,
      color: 'from-purple-500/20 to-fuchsia-500/10 border-purple-500/30',
      iconColor: 'text-purple-400',
      view: 'internships',
    },
    {
      title: 'Achievements',
      value: state.achievements.length,
      desc: 'Excellence Timeline',
      icon: History,
      color: 'from-rose-500/20 to-pink-500/10 border-rose-500/30',
      iconColor: 'text-rose-400',
      view: 'achievements',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative bg-zinc-900 rounded-3xl p-6 md:p-8 overflow-hidden border border-zinc-800 shadow-xl">
        {/* Abstract background gradient blobs */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-violet-400 font-medium text-sm mb-1 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Student Career Companion
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Welcome back, Prathima!
            </h1>
            <p className="text-zinc-400 text-sm md:text-base mt-2 max-w-xl">
              Track your student professional goals, optimize ATS scores, manage certificate validation vault, and build your dream portfolio.
            </p>
          </div>

          <div className="flex gap-3 shrink-0">
            <button
              onClick={() => onNavigate('resumes')}
              className="px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-violet-600/20 transition-all hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
            >
              <Rocket className="w-4 h-4" /> AI Resume Optimizer
            </button>
            <button
              onClick={handleRefreshGit}
              disabled={isRefreshingGit}
              className="p-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-xl text-sm font-medium transition-all cursor-pointer flex items-center justify-center border border-zinc-700/50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshingGit ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onNavigate(stat.view)}
              className={`p-5 rounded-2xl bg-gradient-to-br ${stat.color} border shadow-md flex items-center justify-between group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
            >
              <div>
                <span className="text-zinc-400 text-sm font-medium">{stat.title}</span>
                <div className="text-3xl font-extrabold text-white mt-1 group-hover:text-violet-400 transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs text-zinc-500 mt-2 flex items-center gap-1">
                  <span>{stat.desc}</span>
                </div>
              </div>
              <div className={`p-3 bg-zinc-950/80 rounded-xl border border-zinc-800 ${stat.iconColor} shadow-inner`}>
                <Icon className="w-6 h-6" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-900">
        <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider text-zinc-400">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button
            onClick={() => onNavigate('resumes')}
            className="p-4 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl text-center flex flex-col items-center justify-center gap-2 group transition-all cursor-pointer"
          >
            <PlusCircle className="w-5 h-5 text-violet-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold text-white">Optimize Resume</span>
          </button>
          <button
            onClick={() => onNavigate('projects')}
            className="p-4 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl text-center flex flex-col items-center justify-center gap-2 group transition-all cursor-pointer"
          >
            <FolderGit2 className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold text-white">Add Project Card</span>
          </button>
          <button
            onClick={() => onNavigate('certificates')}
            className="p-4 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl text-center flex flex-col items-center justify-center gap-2 group transition-all cursor-pointer"
          >
            <Award className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold text-white">Upload Certificate</span>
          </button>
          <button
            onClick={() => onNavigate('notes')}
            className="p-4 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl text-center flex flex-col items-center justify-center gap-2 group transition-all cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold text-white">Placement Notes</span>
          </button>
        </div>
      </div>

      {/* Activities & Upcoming Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Goals Management */}
        <div className="lg:col-span-7 bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" /> Upcoming Placement Goals
              </h2>
              <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 font-medium">
                {state.goals.filter(g => !g.completed).length} Pending
              </span>
            </div>

            {/* List of Goals */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {state.goals.length === 0 ? (
                <div className="text-center py-8 text-zinc-500 text-sm">
                  All goals completed! Set a new career target below.
                </div>
              ) : (
                state.goals.map((goal) => (
                  <div
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    className="flex items-center justify-between p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 hover:border-zinc-700 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${
                        goal.completed ? 'bg-violet-600 border-violet-500 text-white' : 'border-zinc-700 group-hover:border-zinc-500'
                      }`}>
                        {goal.completed && <CheckCircle className="w-3.5 h-3.5" />}
                      </div>
                      <span className={`text-sm ${goal.completed ? 'line-through text-zinc-500' : 'text-white'}`}>
                        {goal.title}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500 font-mono shrink-0">
                      {goal.targetDate}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick add Goal Form */}
          <form onSubmit={handleAddGoal} className="mt-6 pt-4 border-t border-zinc-800 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="Next goal (e.g. Solve 5 Graph problems)..."
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 text-white px-3 py-2 rounded-xl text-sm focus:outline-none focus:border-violet-500 flex-1 placeholder-zinc-600"
            />
            <input
              type="date"
              value={newGoalDate}
              onChange={(e) => setNewGoalDate(e.target.value)}
              className="bg-zinc-950 border border-zinc-800 text-white px-3 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500 placeholder-zinc-600"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1 border border-zinc-700/50"
            >
              <Plus className="w-4 h-4" /> Add Goal
            </button>
          </form>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-5 bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-violet-400" /> Recent Activities
              </h2>
            </div>

            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {state.activities.length === 0 ? (
                <div className="text-center py-12 text-zinc-500 text-sm">
                  No logged activities yet. Add resume or project details to start.
                </div>
              ) : (
                state.activities.map((act) => (
                  <div key={act.id} className="flex gap-3 items-start">
                    <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                      act.type === 'resume' ? 'bg-emerald-400' :
                      act.type === 'project' ? 'bg-blue-400' :
                      act.type === 'certificate' ? 'bg-amber-400' : 'bg-violet-400'
                    }`} />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-zinc-200">
                        {act.action.toUpperCase()} - {act.title}
                      </div>
                      <div className="text-xs text-zinc-500">{act.timestamp}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={() => onNavigate('achievements')}
            className="mt-4 w-full py-2.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors rounded-xl text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
          >
            View Full Timeline <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
