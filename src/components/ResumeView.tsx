import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Star,
  Trash2,
  Edit,
  Download,
  Eye,
  Plus,
  Tag,
  Sparkles,
  TrendingUp,
  X,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  FileSearch,
  CheckCircle,
  Copy
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Resume } from '../types';
import { analyzeResumeWithAI } from '../utils/ai';

interface ResumeViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

const tagOptions = ['Placement', 'Internship', 'Hackathon', 'General', 'Frontend', 'Backend', 'AI'];

// Realistic baseline resume text content template for AI Analysis
const defaultResumeText = `PRATHIMA GONDU
gonduprathima@gmail.com | SDE Aspirant

SUMMARY:
Highly motivated student pursuing Software Engineering. Proven experience building responsive React architectures, backend Express microservices, and implementing Gemini AI modules.

TECHNICAL SKILLS:
- Languages: JavaScript, TypeScript, Python, Java, SQL
- Frontend: React, Redux, Tailwind CSS, Framer Motion
- Backend: Node.js, Express, FastAPI
- Databases: PostgreSQL, Firebase Firestore

EXPERIENCE:
STEP Intern @ Google (May 2025 - Aug 2025)
- Collaborated on core YouTube infrastructure safety controls.
- Optimized codebase modules, reducing latency during asset verification loops.

PROJECTS:
CareerHub Dashboard
- Built a premium full-stack personal career optimization platform.
- Enabled ATS score analytics and custom certificate validation frameworks.`;

export const ResumeView: React.FC<ResumeViewProps> = ({ addToast }) => {
  const { state, addResume, updateResume, deleteResume, toggleFavoriteResume } = useCareer();
  const [activeTab, setActiveTab] = useState<'vault' | 'comparison'>('vault');

  // Modals / forms states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newTags, setNewTags] = useState<string[]>(['General']);
  const [newFavorite, setNewFavorite] = useState(false);

  // Edit states
  const [editingResume, setEditingResume] = useState<Resume | null>(null);

  // Comparison states
  const [compareIdA, setCompareIdA] = useState('');
  const [compareIdB, setCompareIdB] = useState('');

  // AI Analyzer states
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [activeAnalysisResult, setActiveAnalysisResult] = useState<{
    resumeName: string;
    score: number;
    missingKeywords: string[];
    grammarSuggestions: string[];
    skillSuggestions: string[];
    projectSuggestions: string[];
    simulated?: boolean;
  } | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newRole.trim()) return;

    addResume({
      name: newName.endsWith('.pdf') ? newName : `${newName}.pdf`,
      targetRole: newRole,
      fileUrl: '#',
      isFavorite: newFavorite,
      tags: newTags
    });

    addToast(`Resume "${newName}" added to vault!`, 'success');
    setIsAddOpen(false);
    setNewName('');
    setNewRole('');
    setNewTags(['General']);
    setNewFavorite(false);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingResume) return;

    updateResume(editingResume.id, {
      name: editingResume.name,
      targetRole: editingResume.targetRole,
      tags: editingResume.tags,
      isFavorite: editingResume.isFavorite
    });

    addToast(`Resume details updated successfully!`, 'success');
    setEditingResume(null);
  };

  const handleRunAI = async (resume: Resume) => {
    setAnalyzingId(resume.id);
    addToast(`Running Gemini ATS Analysis for ${resume.name}...`, 'info');

    try {
      const response = await analyzeResumeWithAI(defaultResumeText, resume.targetRole);
      updateResume(resume.id, {
        atsScore: response.score,
        atsFeedback: response
      });

      setActiveAnalysisResult({
        resumeName: resume.name,
        ...response
      });

      addToast(`ATS optimization report compiled for "${resume.name}"!`, 'success');
    } catch (e) {
      addToast(`Could not complete AI analysis. Check network.`, 'error');
    } finally {
      setAnalyzingId(null);
    }
  };

  const toggleTag = (tag: string, isEditing: boolean = false) => {
    if (isEditing && editingResume) {
      const tags = editingResume.tags.includes(tag)
        ? editingResume.tags.filter(t => t !== tag)
        : [...editingResume.tags, tag];
      setEditingResume({ ...editingResume, tags });
    } else {
      setNewTags(prev =>
        prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
      );
    }
  };

  // Compare selected resumes
  const resumeA = state.resumes.find(r => r.id === compareIdA);
  const resumeB = state.resumes.find(r => r.id === compareIdB);

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <FileText className="text-emerald-400 w-8 h-8" /> Resume Vault & AI Analyzer
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Store tailored resume drafts, run automated ATS keyword scores, and compare version differences.
          </p>
        </div>

        <div className="flex gap-2">
          {/* Tabs switch */}
          <div className="bg-zinc-900 border border-zinc-800 p-1 rounded-xl flex">
            <button
              onClick={() => setActiveTab('vault')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                activeTab === 'vault' ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Resume Vault
            </button>
            <button
              onClick={() => setActiveTab('comparison')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                activeTab === 'comparison' ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Version Compare
            </button>
          </div>

          <button
            onClick={() => setIsAddOpen(true)}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Resume
          </button>
        </div>
      </div>

      {activeTab === 'vault' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {state.resumes.length === 0 ? (
            <div className="col-span-full py-16 text-center border-2 border-dashed border-zinc-800 rounded-3xl bg-zinc-950">
              <FileText className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
              <p className="text-zinc-300 font-medium">Your resume vault is empty.</p>
              <p className="text-zinc-500 text-xs mt-1">Upload different resume versions optimized for SDE or AI target fields.</p>
            </div>
          ) : (
            state.resumes.map((resume) => (
              <motion.div
                key={resume.id}
                layoutId={`resume-card-${resume.id}`}
                className="bg-zinc-900 border border-zinc-800/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:border-zinc-700/80 transition-all relative overflow-hidden"
              >
                {/* Score badge in background */}
                {resume.atsScore !== undefined && (
                  <div className="absolute top-5 right-5 flex flex-col items-end">
                    <div className="text-xs text-zinc-500 font-mono">ATS</div>
                    <div className={`text-xl font-black ${
                      resume.atsScore >= 85 ? 'text-emerald-400' : resume.atsScore >= 70 ? 'text-amber-400' : 'text-rose-400'
                    }`}>
                      {resume.atsScore}%
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-start gap-3">
                    <div className="p-3 bg-zinc-950 text-emerald-400 rounded-xl border border-zinc-800 shrink-0">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 pr-12">
                      <h3 className="text-white font-bold text-base truncate flex items-center gap-1.5">
                        {resume.name}
                        {resume.isFavorite && <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />}
                      </h3>
                      <p className="text-zinc-400 text-xs font-semibold mt-0.5">{resume.targetRole}</p>
                      <p className="text-zinc-500 text-[10px] font-mono mt-1">Updated {resume.lastUpdated}</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {resume.tags.map((tag, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between gap-2">
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleRunAI(resume)}
                      disabled={analyzingId !== null}
                      className="px-3 py-1.5 bg-zinc-950 hover:bg-zinc-800/80 text-violet-400 hover:text-white rounded-lg border border-zinc-800 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                    >
                      {analyzingId === resume.id ? (
                        <RefreshCw className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5" />
                      )}
                      {resume.atsScore !== undefined ? 'Re-Analyze' : 'ATS Check'}
                    </button>

                    {resume.atsFeedback && (
                      <button
                        onClick={() => setActiveAnalysisResult({ resumeName: resume.name, ...resume.atsFeedback! })}
                        className="p-1.5 text-zinc-400 hover:text-white bg-zinc-950 border border-zinc-800 rounded-lg cursor-pointer"
                        title="View Report"
                      >
                        <FileSearch className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setEditingResume(resume)}
                      className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Edit details"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleFavoriteResume(resume.id)}
                      className="p-1.5 text-zinc-400 hover:text-amber-400 hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Favorite"
                    >
                      <Star className={`w-4 h-4 ${resume.isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                    <button
                      onClick={() => {
                        deleteResume(resume.id);
                        addToast(`Resume "${resume.name}" deleted.`, 'info');
                      }}
                      className="p-1.5 text-zinc-400 hover:text-rose-400 hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Delete draft"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      ) : (
        /* Resume version comparison view */
        <div className="space-y-6">
          <div className="bg-zinc-950 p-5 rounded-2xl border border-zinc-900 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              {/* Select resume A */}
              <select
                value={compareIdA}
                onChange={(e) => setCompareIdA(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none w-full sm:w-64 cursor-pointer"
              >
                <option value="">-- Select Resume A --</option>
                {state.resumes.map(r => (
                  <option key={r.id} value={r.id}>{r.name} ({r.targetRole})</option>
                ))}
              </select>

              <div className="text-zinc-500 font-bold self-center">VS</div>

              {/* Select resume B */}
              <select
                value={compareIdB}
                onChange={(e) => setCompareIdB(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none w-full sm:w-64 cursor-pointer"
              >
                <option value="">-- Select Resume B --</option>
                {state.resumes.map(r => (
                  <option key={r.id} value={r.id}>{r.name} ({r.targetRole})</option>
                ))}
              </select>
            </div>

            <div className="text-xs text-zinc-400">
              Pick two resume versions to evaluate technical tags, roles, and ATS scores side-by-side.
            </div>
          </div>

          {resumeA && resumeB ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Card A */}
              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg relative overflow-hidden">
                <div className="absolute top-6 right-6 text-emerald-400 font-mono text-xs uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Draft A</div>
                <h3 className="text-xl font-extrabold text-white">{resumeA.name}</h3>
                <p className="text-violet-400 text-sm font-semibold mt-1">{resumeA.targetRole}</p>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                    <span className="text-zinc-500 text-xs font-semibold">ATS score</span>
                    <div className="text-2xl font-black text-white mt-1">
                      {resumeA.atsScore !== undefined ? `${resumeA.atsScore}%` : 'N/A'}
                    </div>
                  </div>
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                    <span className="text-zinc-500 text-xs font-semibold">Keywords status</span>
                    <div className="text-xs font-semibold text-white mt-2">
                      {resumeA.atsFeedback ? `${resumeA.atsFeedback.missingKeywords.length} missing keywords` : 'Not analyzed yet'}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <span className="text-zinc-500 text-xs font-bold block mb-2">Technical Alignment Tags</span>
                  <div className="flex flex-wrap gap-1.5">
                    {resumeA.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {resumeA.atsFeedback && (
                  <div className="mt-6 space-y-4">
                    <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800/60">
                      <span className="text-amber-400 text-xs font-bold block mb-1">Key improvement action</span>
                      <p className="text-zinc-300 text-xs leading-relaxed">
                        {resumeA.atsFeedback.grammarSuggestions[0]}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Card B */}
              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg relative overflow-hidden">
                <div className="absolute top-6 right-6 text-blue-400 font-mono text-xs uppercase bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">Draft B</div>
                <h3 className="text-xl font-extrabold text-white">{resumeB.name}</h3>
                <p className="text-violet-400 text-sm font-semibold mt-1">{resumeB.targetRole}</p>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                    <span className="text-zinc-500 text-xs font-semibold">ATS score</span>
                    <div className="text-2xl font-black text-white mt-1">
                      {resumeB.atsScore !== undefined ? `${resumeB.atsScore}%` : 'N/A'}
                    </div>
                  </div>
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800">
                    <span className="text-zinc-500 text-xs font-semibold">Keywords status</span>
                    <div className="text-xs font-semibold text-white mt-2">
                      {resumeB.atsFeedback ? `${resumeB.atsFeedback.missingKeywords.length} missing keywords` : 'Not analyzed yet'}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <span className="text-zinc-500 text-xs font-bold block mb-2">Technical Alignment Tags</span>
                  <div className="flex flex-wrap gap-1.5">
                    {resumeB.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {resumeB.atsFeedback && (
                  <div className="mt-6 space-y-4">
                    <div className="p-4 bg-zinc-950 rounded-xl border border-zinc-800/60">
                      <span className="text-amber-400 text-xs font-bold block mb-1">Key improvement action</span>
                      <p className="text-zinc-300 text-xs leading-relaxed">
                        {resumeB.atsFeedback.grammarSuggestions[0]}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="py-24 text-center border border-zinc-800 rounded-3xl bg-zinc-950 text-zinc-500 text-sm">
              Please select two different resumes from the dropdowns above to trigger direct side-by-side comparison.
            </div>
          )}
        </div>
      )}

      {/* ADD RESUME MODAL */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddOpen(false)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Add Resume Version</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Resume Name</label>
                <input
                  type="text"
                  placeholder="e.g. Prathima_Frontend_React_2026"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Target Role</label>
                <input
                  type="text"
                  placeholder="e.g. Frontend Software Engineer"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-2">Category Tags</label>
                <div className="flex flex-wrap gap-1.5">
                  {tagOptions.map((tag) => {
                    const isSelected = newTags.includes(tag);
                    return (
                      <button
                        type="button"
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                          isSelected ? 'bg-violet-600 border-violet-500 text-white' : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="fav"
                  checked={newFavorite}
                  onChange={(e) => setNewFavorite(e.target.checked)}
                  className="rounded bg-zinc-950 border-zinc-800 text-violet-600 focus:ring-0"
                />
                <label htmlFor="fav" className="text-xs text-zinc-400 cursor-pointer select-none">
                  Mark as favorite (default target draft)
                </label>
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
                  Save Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT RESUME MODAL */}
      {editingResume && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditingResume(null)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Edit Resume Details</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Resume Name</label>
                <input
                  type="text"
                  value={editingResume.name}
                  onChange={(e) => setEditingResume({ ...editingResume, name: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Target Role</label>
                <input
                  type="text"
                  value={editingResume.targetRole}
                  onChange={(e) => setEditingResume({ ...editingResume, targetRole: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-2">Category Tags</label>
                <div className="flex flex-wrap gap-1.5">
                  {tagOptions.map((tag) => {
                    const isSelected = editingResume.tags.includes(tag);
                    return (
                      <button
                        type="button"
                        key={tag}
                        onClick={() => toggleTag(tag, true)}
                        className={`text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                          isSelected ? 'bg-violet-600 border-violet-500 text-white' : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800 mt-6">
                <button
                  type="button"
                  onClick={() => setEditingResume(null)}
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

      {/* AI REPORT DETAILED OVERLAY */}
      {activeAnalysisResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-md" onClick={() => setActiveAnalysisResult(null)} />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl space-y-6"
          >
            <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="text-violet-400 text-xs font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Gemini Recruiter Insights
                </span>
                <h2 className="text-xl font-black text-white mt-1">ATS Optimization Report</h2>
                <p className="text-zinc-500 text-xs font-mono mt-0.5">{activeAnalysisResult.resumeName}</p>
              </div>

              <button
                onClick={() => setActiveAnalysisResult(null)}
                className="p-1 rounded-lg bg-zinc-950 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Score circle */}
            <div className="flex flex-col sm:flex-row gap-6 items-center bg-zinc-950 p-6 rounded-2xl border border-zinc-800/60 shadow-inner">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center rounded-full bg-zinc-900 border-4 border-violet-500/20 shadow-lg">
                <div className="text-center">
                  <span className="text-2xl font-black text-white">{activeAnalysisResult.score}%</span>
                  <div className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider mt-0.5">ATS Score</div>
                </div>
              </div>

              <div className="text-center sm:text-left">
                <h3 className="text-white font-bold text-base flex items-center justify-center sm:justify-start gap-1">
                  ATS Suitability Grade: <span className="text-violet-400">{activeAnalysisResult.score >= 85 ? 'Premium' : activeAnalysisResult.score >= 70 ? 'Optimal' : 'Needs Optimization'}</span>
                </h3>
                <p className="text-zinc-400 text-xs mt-1 leading-relaxed max-w-md">
                  This report maps resume semantics directly against standard tech-stack competencies. Integrate missing keywords and grammatical refactoring to reach a score of 95+.
                </p>
                {activeAnalysisResult.simulated && (
                  <div className="mt-2 text-[10px] text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 inline-block font-mono">
                    ⚠️ Demo simulated report. Setup live Gemini API key inside Secrets to optimize active drafts.
                  </div>
                )}
              </div>
            </div>

            {/* Recommendations Panels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {/* Missing Keywords */}
              <div className="space-y-2">
                <span className="text-zinc-400 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400" /> Missing Keywords
                </span>
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80 min-h-36">
                  <ul className="space-y-2">
                    {activeAnalysisResult.missingKeywords.map((kw, i) => (
                      <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                        <span className="mt-1 text-amber-400 text-base leading-none">•</span>
                        <span>{kw}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Phrasing & Grammar */}
              <div className="space-y-2">
                <span className="text-zinc-400 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Grammar / Phrasing
                </span>
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80 min-h-36">
                  <ul className="space-y-2">
                    {activeAnalysisResult.grammarSuggestions.map((sug, i) => (
                      <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                        <span className="mt-1 text-emerald-400 text-base leading-none">•</span>
                        <span>{sug}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Skills Suggested */}
              <div className="space-y-2">
                <span className="text-zinc-400 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-blue-400" /> Core Skill Goals
                </span>
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80 min-h-36">
                  <ul className="space-y-2">
                    {activeAnalysisResult.skillSuggestions.map((skill, i) => (
                      <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                        <span className="mt-1 text-blue-400 text-base leading-none">•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Portfolio Projects */}
              <div className="space-y-2">
                <span className="text-zinc-400 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-purple-400" /> Recommended Projects
                </span>
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80 min-h-36">
                  <ul className="space-y-2">
                    {activeAnalysisResult.projectSuggestions.map((proj, i) => (
                      <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                        <span className="mt-1 text-purple-400 text-base leading-none">•</span>
                        <span>{proj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-zinc-800">
              <button
                onClick={() => setActiveAnalysisResult(null)}
                className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
