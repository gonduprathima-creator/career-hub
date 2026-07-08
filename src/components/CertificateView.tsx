import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Search,
  ExternalLink,
  Download,
  Trash2,
  Plus,
  Sparkles,
  Calendar,
  Building,
  Filter,
  X,
  HelpCircle,
  RefreshCw,
  Edit
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Certificate } from '../types';
import { generateCertificateDescription } from '../utils/ai';

interface CertificateViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

const categories = ['All', 'Cloud', 'AI & Data Science', 'Full Stack', 'Mobile Dev', 'Cybersecurity', 'Other'];

export const CertificateView: React.FC<CertificateViewProps> = ({ addToast }) => {
  const { state, addCertificate, updateCertificate, deleteCertificate } = useCareer();

  // Search/Filter states
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'alpha'>('date-desc');

  // Modals / forms states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [org, setOrg] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('Cloud');
  const [desc, setDesc] = useState('');
  const [link, setLink] = useState('');
  const [previewImg, setPreviewImg] = useState('');

  // AI loading state
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);

  // Edit details states
  const [editingCert, setEditingCert] = useState<Certificate | null>(null);

  const handleGenerateAIDescription = async () => {
    if (!title.trim() || !org.trim()) {
      addToast('Please enter Certificate Title and Organization first to generate a tailored description.', 'info');
      return;
    }
    setIsGeneratingDesc(true);
    addToast('Generating professional validation description...', 'info');

    try {
      const response = await generateCertificateDescription(title, org);
      setDesc(response);
      addToast('AI Description successfully updated!', 'success');
    } catch (e) {
      addToast('Could not complete description generation.', 'error');
    } finally {
      setIsGeneratingDesc(false);
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !org.trim() || !date.trim()) return;

    const fallbackImg = 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80';

    addCertificate({
      title,
      organization: org,
      issueDate: date,
      category,
      description: desc || 'Completed credential requirements validating critical subject matter competencies.',
      credentialLink: link || 'https://verify.org',
      fileUrl: previewImg || fallbackImg
    });

    addToast(`Certificate "${title}" added to vault!`, 'success');
    setIsAddOpen(false);

    // Reset states
    setTitle('');
    setOrg('');
    setDate('');
    setCategory('Cloud');
    setDesc('');
    setLink('');
    setPreviewImg('');
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert) return;

    updateCertificate(editingCert.id, {
      title: editingCert.title,
      organization: editingCert.organization,
      issueDate: editingCert.issueDate,
      category: editingCert.category,
      description: editingCert.description,
      credentialLink: editingCert.credentialLink,
    });

    addToast(`Certificate details updated!`, 'success');
    setEditingCert(null);
  };

  // Filter and sort certificates
  const filteredCerts = state.certificates
    .filter(cert => {
      const matchesSearch = cert.title.toLowerCase().includes(search.toLowerCase()) ||
                            cert.organization.toLowerCase().includes(search.toLowerCase()) ||
                            cert.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || cert.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime();
      } else if (sortBy === 'date-asc') {
        return new Date(a.issueDate).getTime() - new Date(b.issueDate).getTime();
      } else {
        return a.title.localeCompare(b.title);
      }
    });

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Award className="text-amber-400 w-8 h-8" /> Certificate Vault
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Validate cloud certifications, university excellence awards, and continuous learning micro-credentials.
          </p>
        </div>

        <button
          onClick={() => setIsAddOpen(true)}
          className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-violet-600/20 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Upload Certificate
        </button>
      </div>

      {/* Filters bar */}
      <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-900 flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-zinc-500" />
          <input
            type="text"
            placeholder="Search credentials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 text-zinc-300 pl-10 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:border-violet-500 placeholder-zinc-500"
          />
        </div>

        {/* Sort & Category buttons wrapper */}
        <div className="flex flex-wrap gap-2 justify-end w-full md:w-auto">
          {/* Categories select pills */}
          <div className="hidden lg:flex gap-1.5 bg-zinc-900 p-1 rounded-xl border border-zinc-800/60">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  selectedCategory === cat ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex lg:hidden w-full sm:w-auto">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none w-full"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Sort selection */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none w-full sm:w-44 cursor-pointer"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="alpha">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCerts.length === 0 ? (
          <div className="col-span-full py-16 text-center border-2 border-dashed border-zinc-800 rounded-3xl bg-zinc-950">
            <Award className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
            <p className="text-zinc-300 font-medium">No certificates match your query.</p>
            <p className="text-zinc-500 text-xs mt-1">Try resetting the category filter or add a new certificate.</p>
          </div>
        ) : (
          filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="bg-zinc-900 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-lg hover:border-zinc-700/80 transition-all flex flex-col justify-between group"
            >
              {/* Preview image cover */}
              <div className="h-44 bg-zinc-950 relative overflow-hidden">
                <img
                  src={cert.fileUrl}
                  alt={cert.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-zinc-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-zinc-800 text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                  {cert.category}
                </div>
              </div>

              {/* Card details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-white font-extrabold text-base leading-tight truncate-2-lines min-h-12">
                    {cert.title}
                  </h3>

                  <div className="space-y-1.5 mt-3">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <Building className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span className="truncate">{cert.organization}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span>Issued {cert.issueDate}</span>
                    </div>
                  </div>

                  <p className="text-zinc-500 text-xs mt-4 leading-relaxed line-clamp-3">
                    {cert.description}
                  </p>
                </div>

                {/* Card footer actions */}
                <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                  <a
                    href={cert.credentialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet-400 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    Verify Credential <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <div className="flex gap-1">
                    <button
                      onClick={() => setEditingCert(cert)}
                      className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Edit certificate details"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        addToast(`Mock download triggered for ${cert.title}.pdf`, 'success');
                      }}
                      className="p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Download PDF"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        deleteCertificate(cert.id);
                        addToast(`Certificate "${cert.title}" deleted.`, 'info');
                      }}
                      className="p-1.5 text-zinc-500 hover:text-rose-400 hover:bg-zinc-800 rounded-lg cursor-pointer"
                      title="Delete certificate"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* UPLOAD / ADD CERTIFICATE MODAL */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddOpen(false)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-lg p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Upload Professional Certificate</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Certificate Title</label>
                  <input
                    type="text"
                    placeholder="AWS Certified Architect"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Issuing Organization</label>
                  <input
                    type="text"
                    placeholder="Amazon Web Services"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Issue Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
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
                <div className="flex justify-between items-center mb-1">
                  <label className="text-zinc-400 text-xs font-bold">Certificate Description</label>
                  <button
                    type="button"
                    onClick={handleGenerateAIDescription}
                    disabled={isGeneratingDesc}
                    className="text-violet-400 hover:text-white text-xs font-bold flex items-center gap-1 transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {isGeneratingDesc ? (
                      <RefreshCw className="w-3 h-3 animate-spin" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5" />
                    )}
                    Generate Description with AI
                  </button>
                </div>
                <textarea
                  rows={3}
                  placeholder="Summarize key architectural principles or software fields verified by this certificate..."
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500 placeholder-zinc-600 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Verification Link</label>
                  <input
                    type="url"
                    placeholder="https://aws.amazon.com/verify..."
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="text-zinc-400 text-xs font-bold block mb-1">Preview image cover URL (optional)</label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={previewImg}
                    onChange={(e) => setPreviewImg(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  />
                </div>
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
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT CERTIFICATE DETAILS MODAL */}
      {editingCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditingCert(null)} />
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-md p-6 overflow-hidden shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Edit Certificate Details</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Certificate Title</label>
                <input
                  type="text"
                  value={editingCert.title}
                  onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Issuing Organization</label>
                <input
                  type="text"
                  value={editingCert.organization}
                  onChange={(e) => setEditingCert({ ...editingCert, organization: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Issue Date</label>
                <input
                  type="date"
                  value={editingCert.issueDate}
                  onChange={(e) => setEditingCert({ ...editingCert, issueDate: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Verification Link</label>
                <input
                  type="url"
                  value={editingCert.credentialLink}
                  onChange={(e) => setEditingCert({ ...editingCert, credentialLink: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                  required
                />
              </div>

              <div>
                <label className="text-zinc-400 text-xs font-bold block mb-1">Certificate Description</label>
                <textarea
                  rows={3}
                  value={editingCert.description}
                  onChange={(e) => setEditingCert({ ...editingCert, description: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500 resize-none"
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-zinc-800 mt-6">
                <button
                  type="button"
                  onClick={() => setEditingCert(null)}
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
