import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  CheckCircle,
  Plus,
  Trash2,
  Calendar,
  FileCheck,
  Building,
  ToggleLeft,
  ToggleRight,
  PlusCircle,
  Clock,
  X,
  Edit
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Internship } from '../types';

interface InternshipViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export const InternshipView: React.FC<InternshipViewProps> = ({ addToast }) => {
  const { state, addInternship, updateInternship, deleteInternship } = useCareer();

  // Modals / forms state
  const [isOpen, setIsOpen] = useState(false);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [duration, setDuration] = useState('');
  const [status, setStatus] = useState<'Upcoming' | 'Ongoing' | 'Completed'>('Completed');

  // Checklist input items
  const [expInput, setExpInput] = useState('');
  const [experiences, setExperiences] = useState<string[]>([]);

  // Editing details
  const [editingIntern, setEditingIntern] = useState<Internship | null>(null);

  const handleAddExpItem = () => {
    if (!expInput.trim()) return;
    setExperiences(prev => [...prev, expInput.trim()]);
    setExpInput('');
  };

  const handleRemoveExpItem = (idx: number) => {
    setExperiences(prev => prev.filter((_, i) => i !== idx));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim() || !duration.trim()) return;

    // Default key experiences checklist
    const finalExperiences = experiences.length > 0 ? experiences : ['Assisted core backend refactoring loops.', 'Maintained unit test definitions.'];

    addInternship({
      company,
      role,
      duration,
      offerLetterReceived: false,
      certificateReceived: false,
      status,
      experiences: finalExperiences.map((exp, idx) => ({
        id: `exp-${idx}-${Date.now()}`,
        task: exp,
        completed: false
      }))
    });

    addToast(`Internship tracker at "${company}" created!`, 'success');
    setIsOpen(false);

    // Reset forms
    setCompany('');
    setRole('');
    setDuration('');
    setStatus('Completed');
    setExperiences([]);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingIntern) return;

    updateInternship(editingIntern.id, {
      company: editingIntern.company,
      role: editingIntern.role,
      duration: editingIntern.duration,
      status: editingIntern.status
    });

    addToast(`Internship details updated successfully!`, 'success');
    setEditingIntern(null);
  };

  const toggleDocument = (internId: string, docType: 'offer' | 'certificate') => {
    const item = state.internships.find(i => i.id === internId);
    if (!item) return;

    if (docType === 'offer') {
      updateInternship(internId, { offerLetterReceived: !item.offerLetterReceived });
      addToast(`Offer Letter marked as ${!item.offerLetterReceived ? 'Received' : 'Pending'}.`, 'success');
    } else {
      updateInternship(internId, { certificateReceived: !item.certificateReceived });
      addToast(`Internship Certificate marked as ${!item.certificateReceived ? 'Received' : 'Pending'}.`, 'success');
    }
  };

  const toggleExperienceTask = (internId: string, taskId: string) => {
    const item = state.internships.find(i => i.id === internId);
    if (!item) return;

    const updatedExp = (item.experiences || []).map(exp =>
      exp.id === taskId ? { ...exp, completed: !exp.completed } : exp
    );

    updateInternship(internId, { experiences: updatedExp });
  };

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Briefcase className="text-purple-400 w-8 h-8" /> Internship Tracker
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Store professional internship histories, check off completed deliverables, and toggle legal certification releases.
          </p>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/20 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Internship
        </button>
      </div>

      {/* List display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {state.internships.length === 0 ? (
          <div className="col-span-full py-16 text-center border-2 border-dashed border-zinc-800 rounded-3xl bg-zinc-950">
            <Briefcase className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
            <p className="text-zinc-300 font-medium">No internships registered yet.</p>
            <p className="text-zinc-500 text-xs mt-1">Track upcoming STEP programs, startup cooperations, or enterprise internships.</p>
          </div>
        ) : (
          state.internships.map((intern) => (
            <div
              key={intern.id}
              className="bg-zinc-900 border border-zinc-800/80 rounded-3xl p-6 shadow-xl flex flex-col justify-between hover:border-zinc-700 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between border-b border-zinc-800/80 pb-4 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="p-3 bg-zinc-950 text-purple-400 rounded-xl border border-zinc-850 shrink-0">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-white font-extrabold text-lg leading-snug">{intern.role}</h3>
                      <p className="text-zinc-400 text-sm flex items-center gap-1 mt-0.5 font-medium">
                        <Building className="w-3.5 h-3.5 text-zinc-500 shrink-0" /> {intern.company}
                      </p>
                    </div>
                  </div>

                  <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                    intern.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    intern.status === 'Ongoing' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                    'bg-zinc-800 text-zinc-500'
                  }`}>
                    {intern.status}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-zinc-400 font-medium mb-5">
                  <Calendar className="w-4 h-4 text-zinc-500" />
                  <span>Duration: {intern.duration}</span>
                </div>

                {/* Toggles verification status */}
                <div className="bg-zinc-950/80 border border-zinc-850 p-4 rounded-2xl space-y-3 mb-6">
                  <span className="text-zinc-500 text-[10px] font-black uppercase tracking-wider block">Credential Checklist</span>

                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* Offer Letter */}
                    <button
                      onClick={() => toggleDocument(intern.id, 'offer')}
                      className={`flex-1 p-2.5 rounded-xl border flex items-center justify-between text-xs font-semibold cursor-pointer transition-all ${
                        intern.offerLetterReceived
                          ? 'bg-emerald-500/5 border-emerald-500/30 text-emerald-400'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <FileCheck className="w-3.5 h-3.5" /> Offer Letter
                      </span>
                      {intern.offerLetterReceived ? <ToggleRight className="w-5 h-5 text-emerald-400" /> : <ToggleLeft className="w-5 h-5 text-zinc-600" />}
                    </button>

                    {/* Certificate */}
                    <button
                      onClick={() => toggleDocument(intern.id, 'certificate')}
                      className={`flex-1 p-2.5 rounded-xl border flex items-center justify-between text-xs font-semibold cursor-pointer transition-all ${
                        intern.certificateReceived
                          ? 'bg-emerald-500/5 border-emerald-500/30 text-emerald-400'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <FileCheck className="w-3.5 h-3.5" /> Certificate
                      </span>
                      {intern.certificateReceived ? <ToggleRight className="w-5 h-5 text-emerald-400" /> : <ToggleLeft className="w-5 h-5 text-zinc-600" />}
                    </button>
                  </div>
                </div>

                {/* Key Experiences checklist style */}
                <div className="space-y-2.5">
                  <span className="text-zinc-500 text-[10px] font-black uppercase tracking-wider block">Completed deliverables list</span>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {(intern.experiences || []).map((exp) => (
                      <div
                        key={exp.id}
                        onClick={() => toggleExperienceTask(intern.id, exp.id)}
                        className="flex items-start gap-2.5 p-2 bg-zinc-950/40 rounded-xl border border-zinc-850 hover:border-zinc-800 transition-colors cursor-pointer group select-none"
                      >
                        <div className={`mt-0.5 w-4.5 h-4.5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          exp.completed ? 'bg-purple-600 border-purple-500 text-white' : 'border-zinc-700 group-hover:border-zinc-500'
                        }`}>
                          {exp.completed && <CheckCircle className="w-3 h-3" />}
                        </div>
                        <span className={`text-xs ${exp.completed ? 'line-through text-zinc-500' : 'text-zinc-300'}`}>
                          {exp.task}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Bottom Actions */}
              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex justify-end gap-2">
                <button
                  onClick={() => setEditingIntern(intern)}
                  className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
                  title="Edit details"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    deleteInternship(intern.id);
                    addToast(`Removed internship tracking for ${intern.company}`, 'info');
                  }}
                  className="p-1.5 text-zinc-500 hover:text-rose-400 hover:bg-zinc-800 rounded-lg cursor-pointer"
                  title="Remove track"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* CREATE TRACKER MODAL */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-lg p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Add Internship tracker</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Company Label</label>
                  <input
                    type="text"
                    placeholder="e.g. Google India"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Internship Role</label>
                  <input
                    type="text"
                    placeholder="e.g. STEP Intern, Backend Developer"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Duration Range</label>
                  <input
                    type="text"
                    placeholder="e.g. May 2025 - August 2025"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Checklist items dynamic append */}
              <div className="space-y-2">
                <label className="text-zinc-400 text-xs font-bold block">Key Deliverables checklist</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add task (e.g. Configured PostgreSQL migrations)..."
                    value={expInput}
                    onChange={(e) => setExpInput(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddExpItem}
                    className="p-2 bg-zinc-800 text-white rounded-xl hover:bg-zinc-700 cursor-pointer border border-zinc-700/50"
                  >
                    <PlusCircle className="w-5 h-5" />
                  </button>
                </div>

                {experiences.length > 0 && (
                  <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800/80 space-y-1.5 max-h-28 overflow-y-auto mt-2">
                    {experiences.map((exp, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs text-zinc-300">
                        <span>• {exp}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveExpItem(idx)}
                          className="text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800 mt-6">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer shadow-lg shadow-violet-600/15"
                >
                  Save Tracker
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editingIntern && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditingIntern(null)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Edit Tracker Details</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Company</label>
                <input
                  type="text"
                  value={editingIntern.company}
                  onChange={(e) => setEditingIntern({ ...editingIntern, company: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Internship Role</label>
                <input
                  type="text"
                  value={editingIntern.role}
                  onChange={(e) => setEditingIntern({ ...editingIntern, role: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Duration Range</label>
                <input
                  type="text"
                  value={editingIntern.duration}
                  onChange={(e) => setEditingIntern({ ...editingIntern, duration: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Status</label>
                <select
                  value={editingIntern.status}
                  onChange={(e) => setEditingIntern({ ...editingIntern, status: e.target.value as any })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none cursor-pointer"
                >
                  <option value="Upcoming">Upcoming</option>
                  <option value="Ongoing">Ongoing</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800 mt-6">
                <button
                  type="button"
                  onClick={() => setEditingIntern(null)}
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
