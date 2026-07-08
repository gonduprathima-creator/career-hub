import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  Search,
  ExternalLink,
  Plus,
  Trash2,
  BookOpen,
  Code2,
  Bookmark,
  Share2
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';

interface ResourcesViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export const ResourcesView: React.FC<ResourcesViewProps> = ({ addToast }) => {
  const { state, addResourceLink, deleteResourceLink } = useCareer();
  const [search, setSearch] = useState('');

  // Add new state forms
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('Roadmaps');

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    addResourceLink({
      title,
      url: url.startsWith('http') ? url : `https://${url}`,
      category
    });

    addToast(`Bookmark "${title}" saved successfully!`, 'success');
    setTitle('');
    setUrl('');
  };

  const filteredResources = state.resourceLinks.filter(res =>
    res.title.toLowerCase().includes(search.toLowerCase()) ||
    res.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Compass className="text-sky-400 w-8 h-8" /> Learning Resources & Bookmarks
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Store useful coding documentation, bookmark curriculum syllabuses, and save competitive guidelines.
          </p>
        </div>
      </div>

      {/* Main split dashboard: bookmarks list + add link form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Bookmarks container */}
        <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-sky-400" /> Saved Resource Cards
            </h3>

            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search bookmarks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-zinc-300 pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500 placeholder-zinc-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[420px] overflow-y-auto pr-1">
            {filteredResources.length === 0 ? (
              <div className="col-span-full py-12 text-center text-zinc-500 text-xs">
                No bookmark found matching the filters. Create one below.
              </div>
            ) : (
              filteredResources.map((res) => (
                <div
                  key={res.id}
                  className="bg-zinc-950 border border-zinc-850 p-4 rounded-2xl flex flex-col justify-between hover:border-zinc-700 transition-all group"
                >
                  <div>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-500 font-bold uppercase tracking-wider font-mono">
                      {res.category}
                    </span>
                    <h4 className="text-white font-bold text-sm mt-3 leading-snug group-hover:text-violet-400 transition-colors">
                      {res.title}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-zinc-900">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-violet-400 hover:text-white font-semibold flex items-center gap-1 transition-colors"
                    >
                      Visit site <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => {
                        deleteResourceLink(res.id);
                        addToast(`Removed resource bookmark: "${res.title}"`, 'info');
                      }}
                      className="p-1.5 hover:bg-zinc-900 text-zinc-500 hover:text-rose-400 rounded-lg cursor-pointer transition-colors"
                      title="Delete bookmark"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Form add sidebar */}
        <div className="lg:col-span-4 bg-zinc-900 p-6 rounded-3xl border border-zinc-800 shadow-xl self-start">
          <h3 className="text-lg font-bold text-white mb-4 border-b border-zinc-800 pb-3 flex items-center gap-1.5">
            <Plus className="w-5 h-5 text-sky-400" /> Save Bookmark
          </h3>

          <form onSubmit={handleAddResource} className="space-y-4">
            <div>
              <label className="text-zinc-400 text-xs font-bold block mb-1">Bookmark Name</label>
              <input
                type="text"
                placeholder="e.g. roadmap.sh SDE Roadmap"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                required
              />
            </div>

            <div>
              <label className="text-zinc-400 text-xs font-bold block mb-1">Platform Domain URL</label>
              <input
                type="text"
                placeholder="e.g. www.roadmap.sh/software-design"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                required
              />
            </div>

            <div>
              <label className="text-zinc-400 text-xs font-bold block mb-1">Resource Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none cursor-pointer"
              >
                <option value="Roadmaps">Roadmaps & Syllabuses</option>
                <option value="Continuous Learning">Continuous Learning (FCC, MDN)</option>
                <option value="Coding Platforms">Coding Platforms (LeetCode, HR)</option>
                <option value="Other Documentation">Other Documentation</option>
              </select>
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
