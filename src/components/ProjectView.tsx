import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FolderGit2,
  Search,
  Grid,
  List,
  Star,
  ExternalLink,
  Github,
  Plus,
  Trash2,
  Edit,
  Eye,
  Sparkles,
  Layers,
  Calendar,
  X,
  Copy,
  Check,
  RefreshCw
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Project } from '../types';
import { generateLinkedInPost } from '../utils/ai';

interface ProjectViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

const categories = ['All', 'AI', 'Web', 'React', 'Java', 'Python', 'Full Stack', 'Backend'];
const statuses = ['Completed', 'In Progress', 'Planned'];

export const ProjectView: React.FC<ProjectViewProps> = ({ addToast }) => {
  const { state, addProject, updateProject, deleteProject, toggleFeaturedProject } = useCareer();

  // Search/Filter states
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Modals / forms states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [techInput, setTechInput] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [status, setStatus] = useState<'Completed' | 'In Progress' | 'Planned'>('Completed');
  const [category, setCategory] = useState('Web');
  const [isFeatured, setIsFeatured] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  // Edit states
  const [editingProj, setEditingProj] = useState<Project | null>(null);

  // Detailed view / LinkedIn generator modal states
  const [detailedProj, setDetailedProj] = useState<Project | null>(null);
  const [isGeneratingPost, setIsGeneratingPost] = useState(false);
  const [generatedPost, setGeneratedPost] = useState<string | null>(null);
  const [hasCopiedPost, setHasCopiedPost] = useState(false);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !desc.trim()) return;

    // Split tech input into array
    const techStack = techInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const fallbackImg = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80';

    addProject({
      name,
      description: desc,
      techStack: techStack.length > 0 ? techStack : ['React', 'TypeScript'],
      githubUrl: githubUrl || '#',
      liveUrl: liveUrl || '#',
      status,
      category,
      isFeatured,
      imageUrl: imageUrl || fallbackImg
    });

    addToast(`Project "${name}" added successfully!`, 'success');
    setIsAddOpen(false);

    // Reset fields
    setName('');
    setDesc('');
    setTechInput('');
    setGithubUrl('');
    setLiveUrl('');
    setStatus('Completed');
    setCategory('Web');
    setIsFeatured(false);
    setImageUrl('');
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProj) return;

    const techStack = typeof techInput === 'string'
      ? techInput.split(',').map(t => t.trim()).filter(t => t.length > 0)
      : editingProj.techStack;

    updateProject(editingProj.id, {
      name: editingProj.name,
      description: editingProj.description,
      techStack: techStack,
      githubUrl: editingProj.githubUrl,
      liveUrl: editingProj.liveUrl,
      status: editingProj.status,
      category: editingProj.category,
      isFeatured: editingProj.isFeatured
    });

    addToast(`Project details updated!`, 'success');
    setEditingProj(null);
    setTechInput('');
  };

  const handleTriggerLinkedInPost = async (proj: Project) => {
    setIsGeneratingPost(true);
    setGeneratedPost(null);
    addToast(`Generating engaging LinkedIn post celebrating ${proj.name}...`, 'info');

    try {
      const response = await generateLinkedInPost(proj.name, proj.description, 'project');
      setGeneratedPost(response);
      addToast('LinkedIn post generated successfully!', 'success');
    } catch (e) {
      addToast('Failed to generate post. Using offline simulated copy.', 'error');
    } finally {
      setIsGeneratingPost(false);
    }
  };

  const handleCopyPost = () => {
    if (!generatedPost) return;
    navigator.clipboard.writeText(generatedPost);
    setHasCopiedPost(true);
    addToast('Post copied to clipboard! Ready to share on LinkedIn.', 'success');
    setTimeout(() => setHasCopiedPost(false), 2000);
  };

  // Filter projects
  const filteredProjects = state.projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                          p.description.toLowerCase().includes(search.toLowerCase()) ||
                          p.techStack.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || p.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <FolderGit2 className="text-blue-400 w-8 h-8" /> Projects Hub
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Display your software achievements, link repositories, and instantly write tech showcase blogposts.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/20 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {/* Filter / controls bar */}
      <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-900 flex flex-col gap-4">
        {/* Category select bar row */}
        <div className="flex overflow-x-auto gap-1.5 pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer transition-colors ${
                selectedCategory === cat ? 'bg-violet-600 text-white' : 'bg-zinc-900 text-zinc-500 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search, Status and Grid-List toggle Row */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-zinc-500" />
            <input
              type="text"
              placeholder="Search projects by tech, name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 text-zinc-300 pl-10 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:border-violet-500 placeholder-zinc-500"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none w-full sm:w-44 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              {statuses.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            {/* View Mode Toggle */}
            <div className="bg-zinc-900 border border-zinc-800 p-1 rounded-xl flex shrink-0">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg cursor-pointer ${
                  viewMode === 'grid' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
                }`}
                title="Grid view"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg cursor-pointer ${
                  viewMode === 'list' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
                }`}
                title="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Projects list/grid display */}
      {filteredProjects.length === 0 ? (
        <div className="py-24 text-center border-2 border-dashed border-zinc-800 rounded-3xl bg-zinc-950">
          <FolderGit2 className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
          <p className="text-zinc-300 font-medium">No projects match the selected filters.</p>
          <p className="text-zinc-500 text-xs mt-1">Try relaxing your search keywords or add a new showcase card.</p>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className={`bg-zinc-900 border rounded-3xl overflow-hidden shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative ${
                proj.isFeatured ? 'border-violet-500/30 shadow-violet-500/5' : 'border-zinc-800/80'
              }`}
            >
              {/* Highlight badge for featured */}
              {proj.isFeatured && (
                <div className="absolute top-4 right-4 z-10 bg-violet-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow-lg shadow-violet-600/30 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-white text-white" /> FEATURED
                </div>
              )}

              {/* Cover cover Image */}
              <div className="h-48 bg-zinc-950 relative overflow-hidden">
                <img
                  src={proj.imageUrl}
                  alt={proj.name}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-zinc-800 text-[10px] text-blue-400 font-bold uppercase tracking-wider">
                  {proj.category}
                </div>
              </div>

              {/* Card body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-white font-extrabold text-lg group-hover:text-violet-400 transition-colors">
                      {proj.name}
                    </h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-1 ${
                      proj.status === 'Completed' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/10' :
                      proj.status === 'In Progress' ? 'bg-blue-500/15 text-blue-400 border border-blue-500/10' :
                      'bg-zinc-800 text-zinc-500'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        proj.status === 'Completed' ? 'bg-emerald-400' : proj.status === 'In Progress' ? 'bg-blue-400' : 'bg-zinc-500'
                      }`} />
                      {proj.status}
                    </span>
                  </div>

                  <p className="text-zinc-500 text-xs mt-3 leading-relaxed line-clamp-3 min-h-12">
                    {proj.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1 mt-4">
                    {proj.techStack.map((tech, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer layout */}
                <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                  <div className="flex gap-2.5">
                    {proj.githubUrl !== '#' && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 bg-zinc-950 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 rounded-lg cursor-pointer transition-colors"
                        title="GitHub code"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {proj.liveUrl !== '#' && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 bg-zinc-950 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 rounded-lg cursor-pointer transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <button
                      onClick={() => setDetailedProj(proj)}
                      className="p-1.5 bg-zinc-950 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 rounded-lg cursor-pointer transition-colors"
                      title="View details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={() => toggleFeaturedProject(proj.id)}
                      className={`p-1.5 rounded-lg cursor-pointer ${
                        proj.isFeatured ? 'text-amber-400' : 'text-zinc-500 hover:text-white'
                      }`}
                      title="Toggle featured status"
                    >
                      <Star className={`w-4 h-4 ${proj.isFeatured ? 'fill-amber-400' : ''}`} />
                    </button>
                    <button
                      onClick={() => {
                        setEditingProj(proj);
                        setTechInput(proj.techStack.join(', '));
                      }}
                      className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Edit project"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        deleteProject(proj.id);
                        addToast(`Project "${proj.name}" deleted.`, 'info');
                      }}
                      className="p-1.5 text-zinc-500 hover:text-rose-400 hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List Layout horizontal row rows */
        <div className="space-y-4">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className={`bg-zinc-900 border p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-300 ${
                proj.isFeatured ? 'border-violet-500/30' : 'border-zinc-800/80'
              }`}
            >
              <div className="flex items-center gap-4 min-w-0 flex-1">
                <div className="w-16 h-16 rounded-xl bg-zinc-950 shrink-0 overflow-hidden hidden sm:block">
                  <img src={proj.imageUrl} alt={proj.name} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-white font-bold text-base truncate">{proj.name}</h3>
                    {proj.isFeatured && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />}
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-950 border border-zinc-800 text-zinc-500 font-bold">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-zinc-500 text-xs truncate mt-1">{proj.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 self-end sm:self-auto">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  proj.status === 'Completed' ? 'bg-emerald-500/15 text-emerald-400' :
                  proj.status === 'In Progress' ? 'bg-blue-500/15 text-blue-400' : 'bg-zinc-800 text-zinc-500'
                }`}>
                  {proj.status}
                </span>

                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => setDetailedProj(proj)}
                    className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-850 rounded-lg cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setEditingProj(proj);
                      setTechInput(proj.techStack.join(', '));
                    }}
                    className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      deleteProject(proj.id);
                      addToast(`Project "${proj.name}" deleted.`, 'info');
                    }}
                    className="p-1.5 text-zinc-400 hover:text-rose-400 hover:bg-zinc-800 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD SHOWCASE PROJECT CARD MODAL */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddOpen(false)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-lg p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Add Project Card</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Project Name</label>
                  <input
                    type="text"
                    placeholder="e.g. AgriTech IoT Node"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                  >
                    {categories.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Project Description</label>
                <textarea
                  rows={3}
                  placeholder="Summarize key features, architectures, and technical details..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500 resize-none placeholder-zinc-650"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Technology Stack (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. React, TypeScript, Tailwind CSS, Python"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">GitHub Repository URL</label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Live Demo URL</label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                  >
                    {statuses.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Cover Image URL (optional)</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-2">
                <input
                  type="checkbox"
                  id="feat"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded bg-zinc-950 border-zinc-800 text-violet-600 focus:ring-0"
                />
                <label htmlFor="feat" className="text-xs text-zinc-400 cursor-pointer select-none">
                  Mark as featured portfolio project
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
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT SHOWCASE PROJECT CARD DETAILS MODAL */}
      {editingProj && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditingProj(null)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Edit Project Card</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Project Name</label>
                <input
                  type="text"
                  value={editingProj.name}
                  onChange={(e) => setEditingProj({ ...editingProj, name: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Project Description</label>
                <textarea
                  rows={3}
                  value={editingProj.description}
                  onChange={(e) => setEditingProj({ ...editingProj, description: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500 resize-none"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Technology Stack (comma separated)</label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Status</label>
                  <select
                    value={editingProj.status}
                    onChange={(e) => setEditingProj({ ...editingProj, status: e.target.value as any })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                  >
                    {statuses.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Category</label>
                  <select
                    value={editingProj.category}
                    onChange={(e) => setEditingProj({ ...editingProj, category: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                  >
                    {categories.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800 mt-6">
                <button
                  type="button"
                  onClick={() => setEditingProj(null)}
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

      {/* DETAILED VIEW & LINKEDIN GENERATOR MODAL */}
      {detailedProj && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-md" onClick={() => {
            setDetailedProj(null);
            setGeneratedPost(null);
          }} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl space-y-6"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">{detailedProj.category}</span>
                <h3 className="text-2xl font-extrabold text-white mt-1">{detailedProj.name}</h3>
              </div>
              <button
                onClick={() => {
                  setDetailedProj(null);
                  setGeneratedPost(null);
                }}
                className="p-1 rounded-lg bg-zinc-950 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Project Cover */}
            <div className="h-44 rounded-2xl overflow-hidden bg-zinc-950">
              <img src={detailedProj.imageUrl} alt={detailedProj.name} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
            </div>

            {/* Description */}
            <p className="text-zinc-300 text-sm leading-relaxed">
              {detailedProj.description}
            </p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-1.5">
              {detailedProj.techStack.map((tech, idx) => (
                <span key={idx} className="text-xs px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-400 font-mono">
                  {tech}
                </span>
              ))}
            </div>

            {/* Social Post Generator trigger */}
            <div className="border-t border-zinc-800 pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-zinc-400 text-xs font-black uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-4 h-4 text-violet-400 animate-pulse" /> AI LinkedIn Outreach Writer
                </span>
                {!generatedPost && (
                  <button
                    onClick={() => handleTriggerLinkedInPost(detailedProj)}
                    disabled={isGeneratingPost}
                    className="px-3.5 py-1.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-md shadow-violet-600/10"
                  >
                    {isGeneratingPost ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )}
                    Write Social Post
                  </button>
                )}
              </div>

              {generatedPost ? (
                <div className="space-y-3 bg-zinc-950 p-4 rounded-xl border border-zinc-850 shadow-inner relative group/post">
                  <pre className="text-zinc-300 text-xs font-sans whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                    {generatedPost}
                  </pre>

                  <div className="flex justify-between items-center pt-3 border-t border-zinc-900">
                    <span className="text-[10px] text-zinc-500 font-mono">Outreach copy ready</span>
                    <button
                      onClick={handleCopyPost}
                      className="px-3 py-1 bg-zinc-900 hover:bg-zinc-850 text-violet-400 hover:text-white rounded border border-zinc-800 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                    >
                      {hasCopiedPost ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {hasCopiedPost ? 'Copied' : 'Copy Post'}
                    </button>
                  </div>
                </div>
              ) : isGeneratingPost ? (
                <div className="py-12 text-center bg-zinc-950 border border-zinc-850 rounded-xl space-y-2">
                  <RefreshCw className="w-6 h-6 text-violet-400 animate-spin mx-auto" />
                  <p className="text-zinc-400 text-xs">Gemini is designing a beautiful LinkedIn release announce...</p>
                </div>
              ) : (
                <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-850/60 text-center py-6 text-zinc-500 text-xs">
                  Generate an engaging, professional announce draft to share your release of **{detailedProj.name}** with recruiters.
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t border-zinc-800 pt-6">
              <button
                onClick={() => {
                  setDetailedProj(null);
                  setGeneratedPost(null);
                }}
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
