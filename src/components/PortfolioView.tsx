import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ExternalLink,
  Plus,
  Trash2,
  Github,
  Globe,
  Award,
  BookOpen,
  Sparkles,
  Flame,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';

interface PortfolioViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({ addToast }) => {
  const { state, addPortfolioLink, deletePortfolioLink } = useCareer();

  // Links state
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('Personal Portfolio');
  const [url, setUrl] = useState('');

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim()) return;

    addPortfolioLink({
      name,
      platform,
      url: url.startsWith('http') ? url : `https://${url}`
    });

    addToast(`Portfolio link "${name}" added!`, 'success');
    setName('');
    setPlatform('Personal Portfolio');
    setUrl('');
  };

  // Generate GitHub commit matrix mock data
  // 52 weeks * 7 days = 364 days.
  // We can make a grid layout mapping weeks as columns and days as rows.
  // Let's make a beautiful compact 18 columns * 7 rows grid for presentation.
  const weeks = 28;
  const days = 7;
  const gridCells = Array.from({ length: weeks * days }).map((_, idx) => {
    // Randomize density for realism
    const rand = Math.random();
    const count = rand > 0.8 ? Math.floor(Math.random() * 8) + 2 : rand > 0.4 ? Math.floor(Math.random() * 3) + 1 : 0;
    return {
      id: idx,
      count,
      level: count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : 3
    };
  });

  return (
    <div className="space-y-8">
      {/* Header banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Globe className="text-violet-400 w-8 h-8" /> Coding Profile & Portfolio Links
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Aggregate active coding links, view simulated git contribution maps, and showcase problem-solving metrics.
          </p>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* LeetCode Solved Progress */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-4 border-b border-zinc-800/80">
              <h3 className="text-white font-bold text-base flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500 fill-amber-500 animate-pulse" /> LeetCode Stats
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                Active Streak: {state.codingStats.leetCode.activeStreak} Days
              </div>
            </div>

            {/* Concentric-like solved totals display */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-850 text-center">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Easy</span>
                <div className="text-xl font-extrabold text-emerald-400 mt-1">
                  {state.codingStats.leetCode.easySolved}
                </div>
                <span className="text-[9px] text-zinc-600 block mt-1">Target: 200</span>
              </div>

              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-850 text-center">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Medium</span>
                <div className="text-xl font-extrabold text-amber-400 mt-1">
                  {state.codingStats.leetCode.mediumSolved}
                </div>
                <span className="text-[9px] text-zinc-600 block mt-1">Target: 300</span>
              </div>

              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-850 text-center">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Hard</span>
                <div className="text-xl font-extrabold text-rose-400 mt-1">
                  {state.codingStats.leetCode.hardSolved}
                </div>
                <span className="text-[9px] text-zinc-600 block mt-1">Target: 50</span>
              </div>
            </div>

            {/* Solved percentage info */}
            <div className="space-y-2 mt-6">
              <div className="flex justify-between text-xs text-zinc-400">
                <span>Problem Solving Level</span>
                <span className="font-bold text-white">402 Solved</span>
              </div>
              <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-850">
                <div className="bg-violet-600 h-full rounded-full" style={{ width: '74%' }} />
              </div>
            </div>
          </div>

          <div className="text-[11px] text-zinc-500 italic mt-6 bg-zinc-950 p-3 rounded-xl border border-zinc-850/60 leading-relaxed">
            💡 Practice daily! Placement requirements typically target Medium-level Greedy, Sliding Window, and dynamic programming tasks.
          </div>
        </div>

        {/* GitHub Statistics */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center pb-4 border-b border-zinc-800/80">
              <h3 className="text-white font-bold text-base flex items-center gap-2">
                <Github className="w-5 h-5 text-zinc-400" /> GitHub Insights
              </h3>
              <span className="text-xs text-zinc-500 font-mono">
                {state.codingStats.gitHub.username}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-850">
                <span className="text-zinc-500 text-xs font-semibold block">Total Contributions</span>
                <div className="text-2xl font-black text-white mt-1">
                  {state.codingStats.gitHub.contributionsThisYear}
                </div>
              </div>

              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-850">
                <span className="text-zinc-500 text-xs font-semibold block">Public Repositories</span>
                <div className="text-2xl font-black text-white mt-1">
                  14
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <span className="text-zinc-500 text-xs font-bold block mb-2.5">Mock Commit Grid Activity</span>
            <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
              <div className="grid grid-flow-col gap-1 grid-rows-7 select-none">
                {gridCells.map((cell) => (
                  <div
                    key={cell.id}
                    className={`w-2.5 h-2.5 rounded-[1.5px] transition-colors cursor-help ${
                      cell.level === 0 ? 'bg-zinc-950 hover:bg-zinc-800' :
                      cell.level === 1 ? 'bg-emerald-950 border-[0.5px] border-emerald-900 hover:bg-emerald-900' :
                      cell.level === 2 ? 'bg-emerald-800 hover:bg-emerald-700' :
                      'bg-emerald-500'
                    }`}
                    title={`${cell.count} commits on this date`}
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-zinc-500 mt-2 font-mono">
              <span>Less</span>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolio Links List and Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
        {/* Links list */}
        <div className="lg:col-span-7 bg-zinc-900 p-6 rounded-3xl border border-zinc-800 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4 border-b border-zinc-800 pb-3">Active Portfolio Links</h3>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {state.portfolioLinks.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 text-sm">
                No custom links added yet. Build the outreach profile below.
              </div>
            ) : (
              state.portfolioLinks.map((link) => (
                <div
                  key={link.id}
                  className="bg-zinc-950 border border-zinc-850 p-3 rounded-xl flex items-center justify-between hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-zinc-900 text-violet-400 rounded-lg border border-zinc-800">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{link.name}</div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-500 font-mono mt-0.5 inline-block">
                        {link.platform}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-850 rounded-lg cursor-pointer transition-colors"
                      title="Visit URL"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => {
                        deletePortfolioLink(link.id);
                        addToast(`Link "${link.name}" deleted.`, 'info');
                      }}
                      className="p-2 bg-zinc-900 text-zinc-500 hover:text-rose-400 border border-zinc-850 rounded-lg cursor-pointer transition-colors"
                      title="Remove URL"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Append link form */}
        <div className="lg:col-span-5 bg-zinc-900 p-6 rounded-3xl border border-zinc-800 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4 border-b border-zinc-800 pb-3">Link outreach profile</h3>
          <form onSubmit={handleAddLink} className="space-y-4">
            <div>
              <label className="text-zinc-400 text-xs font-bold block mb-1">Link Label / Title</label>
              <input
                type="text"
                placeholder="e.g. My Personal Web Portfolio"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                required
              />
            </div>

            <div>
              <label className="text-zinc-400 text-xs font-bold block mb-1">Platform Category</label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none cursor-pointer"
              >
                <option value="Personal Portfolio">Personal Portfolio</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="GitHub">GitHub</option>
                <option value="LeetCode">LeetCode</option>
                <option value="HackerRank">HackerRank</option>
                <option value="Other">Other Code Profile</option>
              </select>
            </div>

            <div>
              <label className="text-zinc-400 text-xs font-bold block mb-1">Destination URL</label>
              <input
                type="text"
                placeholder="e.g. prathima-dev.vercel.app"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1 shadow-lg shadow-violet-600/15"
            >
              <Plus className="w-4 h-4" /> Save Link
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
