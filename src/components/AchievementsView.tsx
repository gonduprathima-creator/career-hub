import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Calendar,
  CheckCircle,
  Plus,
  Trash2,
  Trophy,
  Users,
  Compass,
  FileCheck,
  Building,
  ExternalLink,
  Edit
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Achievement } from '../types';

interface AchievementsViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

const categories = ['Contests', 'Hackathons', 'Academic', 'Leadership'];

export const AchievementsView: React.FC<AchievementsViewProps> = ({ addToast }) => {
  const { state, addAchievement, updateAchievement, deleteAchievement } = useCareer();

  // Modals / forms state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [org, setOrg] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('Contests');
  const [link, setLink] = useState('');

  // Editing state
  const [editingMilestone, setEditingMilestone] = useState<Achievement | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !org.trim() || !date.trim()) return;

    addAchievement({
      title,
      date,
      organization: org,
      description: desc || 'Achieved milestone ranking amongst peer student cohort.',
      category,
      certificateUrl: link || 'https://verify.org',
      isVerified: false
    });

    addToast(`Achievement "${title}" saved to timeline!`, 'success');
    setIsAddOpen(false);

    // Reset fields
    setTitle('');
    setDate('');
    setOrg('');
    setDesc('');
    setCategory('Contests');
    setLink('');
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMilestone) return;

    updateAchievement(editingMilestone.id, {
      title: editingMilestone.title,
      date: editingMilestone.date,
      organization: editingMilestone.organization,
      description: editingMilestone.description,
      category: editingMilestone.category,
      certificateUrl: editingMilestone.certificateUrl,
    });

    addToast(`Milestone details updated!`, 'success');
    setEditingMilestone(null);
  };

  const handleToggleVerify = (milestoneId: string) => {
    const item = state.achievements.find(a => a.id === milestoneId);
    if (!item) return;

    updateAchievement(milestoneId, { isVerified: !item.isVerified });
    addToast(
      `Certificate ${!item.isVerified ? 'verified & linked' : 'marked as pending'}.`,
      'success'
    );
  };

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Trophy className="text-amber-400 w-8 h-8" /> Career & Academic Timeline
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Display hackathon victories, contest standings, and student leadership milestones in a vertical timeline.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/20 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Achievement
        </button>
      </div>

      {/* Vertical Timeline Container */}
      <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8 py-4">
        {/* Central timeline core vertical line */}
        <div className="absolute left-1.5 sm:left-2 top-0 bottom-0 w-[2px] bg-zinc-800" />

        {state.achievements.length === 0 ? (
          <div className="py-16 text-center border-2 border-dashed border-zinc-800 rounded-3xl bg-zinc-950">
            <Trophy className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
            <p className="text-zinc-300 font-medium">No achievements logged on your timeline.</p>
            <p className="text-zinc-500 text-xs mt-1">Log hacker ranks, contest scores, or class representative milestones.</p>
          </div>
        ) : (
          state.achievements.map((achievement, idx) => (
            <div key={achievement.id} className="relative pl-6 sm:pl-10 pb-12">
              {/* Connector Dot indicator */}
              <div className={`absolute left-0.5 sm:left-1.5 top-1.5 w-4 h-4 rounded-full border-2 bg-zinc-950 flex items-center justify-center shrink-0 -translate-x-1/2 z-10 ${
                achievement.category === 'Contests' ? 'border-amber-400 text-amber-400' :
                achievement.category === 'Hackathons' ? 'border-blue-400 text-blue-400' :
                achievement.category === 'Academic' ? 'border-emerald-400 text-emerald-400' :
                'border-purple-400 text-purple-400'
              }`}>
                <div className="w-1.5 h-1.5 rounded-full bg-current" />
              </div>

              {/* Achievement Card Wrapper */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-zinc-900 border border-zinc-800/80 p-5 rounded-3xl shadow-lg relative group hover:border-zinc-700 transition-colors"
              >
                {/* Category badge */}
                <div className="absolute top-5 right-5 flex gap-2">
                  <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    achievement.category === 'Contests' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' :
                    achievement.category === 'Hackathons' ? 'bg-blue-400/10 text-blue-400 border border-blue-400/20' :
                    achievement.category === 'Academic' ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20' :
                    'bg-purple-400/10 text-purple-400 border border-purple-400/20'
                  }`}>
                    {achievement.category}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h3 className="text-white font-extrabold text-lg leading-snug">
                      {achievement.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-zinc-400 font-medium">
                      <div className="flex items-center gap-1">
                        <Building className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{achievement.organization}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{achievement.date}</span>
                      </div>
                    </div>

                    <p className="text-zinc-500 text-xs mt-4 leading-relaxed max-w-xl">
                      {achievement.description}
                    </p>
                  </div>
                </div>

                {/* Card footer details verification toggles */}
                <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                  <button
                    onClick={() => handleToggleVerify(achievement.id)}
                    className={`text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                      achievement.isVerified ? 'text-emerald-400' : 'text-zinc-500 hover:text-white'
                    }`}
                  >
                    <FileCheck className="w-4 h-4" />
                    {achievement.isVerified ? 'Milestone Verified' : 'Mark as Verified'}
                  </button>

                  <div className="flex items-center gap-2">
                    {achievement.certificateUrl && (
                      <a
                        href={achievement.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-zinc-500 hover:text-violet-400 flex items-center gap-1 transition-colors"
                        title="View Certificate file"
                      >
                        Verify PDF <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <button
                      onClick={() => setEditingMilestone(achievement)}
                      className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Edit milestone"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        deleteAchievement(achievement.id);
                        addToast(`Removed milestone: ${achievement.title}`, 'info');
                      }}
                      className="p-1.5 text-zinc-500 hover:text-rose-400 hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Delete achievement"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          ))
        )}
      </div>

      {/* CREATE MILESTONE MODAL */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddOpen(false)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Add Achievement Milestone</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Milestone Name</label>
                <input
                  type="text"
                  placeholder="e.g. 1st Place Smart India Hackathon"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Organization</label>
                  <input
                    type="text"
                    placeholder="e.g. Ministry of Education"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none cursor-pointer"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Certificate Link (optional)</label>
                  <input
                    type="url"
                    placeholder="https://verify.org/..."
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Short Description</label>
                <textarea
                  rows={3}
                  placeholder="Summarize the ranking, prize structure, or technical scope..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500 resize-none placeholder-zinc-650"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800 mt-6">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer shadow-lg shadow-violet-600/15"
                >
                  Save Milestone
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editingMilestone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditingMilestone(null)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Edit Milestone</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Milestone Name</label>
                <input
                  type="text"
                  value={editingMilestone.title}
                  onChange={(e) => setEditingMilestone({ ...editingMilestone, title: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Organization</label>
                <input
                  type="text"
                  value={editingMilestone.organization}
                  onChange={(e) => setEditingMilestone({ ...editingMilestone, organization: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Date</label>
                  <input
                    type="date"
                    value={editingMilestone.date}
                    onChange={(e) => setEditingMilestone({ ...editingMilestone, date: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Category</label>
                  <select
                    value={editingMilestone.category}
                    onChange={(e) => setEditingMilestone({ ...editingMilestone, category: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none cursor-pointer"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Short Description</label>
                <textarea
                  rows={3}
                  value={editingMilestone.description}
                  onChange={(e) => setEditingMilestone({ ...editingMilestone, description: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500 resize-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800 mt-6">
                <button
                  type="button"
                  onClick={() => setEditingMilestone(null)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
