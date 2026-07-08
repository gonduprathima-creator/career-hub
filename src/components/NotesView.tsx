import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BookOpenCheck,
  Search,
  Plus,
  Trash2,
  FileText,
  Sparkles,
  Edit,
  Eye,
  FileCode,
  Layout,
  Check,
  Heading1,
  BookOpen
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Note } from '../types';

interface NotesViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

const templates = {
  cheatSheet: {
    title: 'Interview Preparation Cheat Sheet',
    category: 'Interview Prep',
    content: `# INTERVIEW CHEAT SHEET: COGNIZANT & SDE GENERAL

## 1. CORE DATA STRUCTURES
- **Greedy Arrays**: Sliding window template.
- **Dynamic Programming**: Memoization vs Tabulation logic.

## 2. DATABASE SYSTEM QUERY (DBMS)
- **INDEXING**: \`CREATE INDEX idx_name ON table(col);\`
- **ACID PROPERTIES**: Atomicity, Consistency, Isolation, Durability.

## 3. OBJECT ORIENTED PATTERNS
- **Abstraction**: Concealing complex architectures.
- **Polymorphism**: Compile-time overloading vs Run-time overriding.`
  },
  projectDoc: {
    title: 'AgriTech IoT Platform Architecture',
    category: 'Project Doc',
    content: `# PROJECT ARCHITECTURE DESIGN: AGRITECH IOT

## 1. STACK REQUIREMENTS
- **Backend**: Express, Node.js v20.
- **Database**: PostgreSQL on Google Cloud SQL.
- **Sensors**: ESP32 microcontroller, MQTT broker.

## 2. MAIN GATEWAY MICROSERVICES
- /api/v1/telemetry: Ingestion pipeline.
- /api/v1/irrigation: Valve automation hooks.`
  },
  tracker: {
    title: 'Placement Preparation Tracker',
    category: 'Habit Tracker',
    content: `# DAILY CAREER PREPARATION CHECKLIST

- [ ] Solve 3 Medium-level LeetCode problems (Array/Strings)
- [ ] Read 1 tech blogpost on System Design principles
- [ ] Complete 1 interview mock query explanation
- [ ] Revise Operating System memory management loops`
  }
};

export const NotesView: React.FC<NotesViewProps> = ({ addToast }) => {
  const { state, addNote, updateNote, deleteNote } = useCareer();

  // Search Note states
  const [search, setSearch] = useState('');
  const [activeNoteId, setActiveNoteId] = useState<string>(
    state.notes.length > 0 ? state.notes[0].id : ''
  );
  const [editorMode, setEditorMode] = useState<'write' | 'preview'>('write');

  // Find active note
  const activeNote = state.notes.find(n => n.id === activeNoteId);

  const handleCreateNewNote = () => {
    const id = `note-${Date.now()}`;
    addNote({
      title: 'Untitled Scratchpad Note',
      category: 'General',
      content: 'Start writing notes here... Supports basic Markdown titles and lists.',
      lastUpdated: new Date().toISOString().split('T')[0]
    });
    setActiveNoteId(id); // CareerContext adds it, let's select it.
    addToast('New scratchpad note created!', 'success');
  };

  const handleSelectTemplate = (tempKey: 'cheatSheet' | 'projectDoc' | 'tracker') => {
    const template = templates[tempKey];
    addNote({
      title: template.title,
      category: template.category,
      content: template.content,
      lastUpdated: new Date().toISOString().split('T')[0]
    });
    addToast(`Template "${template.title}" pre-populated!`, 'success');
  };

  const handleSaveActiveNote = (updates: Partial<Note>) => {
    if (!activeNote) return;
    updateNote(activeNote.id, {
      ...updates,
      lastUpdated: new Date().toISOString().split('T')[0]
    });
  };

  // Basic custom markdown line-by-line renderer
  const renderMarkdown = (text: string) => {
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('# ')) {
        return <h1 key={idx} className="text-xl font-extrabold text-white mt-4 mb-2 tracking-tight">{line.slice(2)}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={idx} className="text-base font-bold text-violet-400 mt-4 mb-1.5">{line.slice(3)}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={idx} className="text-sm font-semibold text-zinc-300 mt-3 mb-1">{line.slice(4)}</h3>;
      }
      if (line.startsWith('- [ ] ') || line.startsWith('- [x] ') || line.startsWith('- [X] ')) {
        const checked = line.startsWith('- [x] ') || line.startsWith('- [X] ');
        return (
          <div key={idx} className="flex items-center gap-2 text-xs text-zinc-300 my-1">
            <span className={`w-4 h-4 rounded border flex items-center justify-center ${checked ? 'bg-violet-600 border-violet-500 text-white' : 'border-zinc-700'}`}>
              {checked && <Check className="w-3 h-3" />}
            </span>
            <span className={checked ? 'line-through text-zinc-500' : ''}>{line.slice(6)}</span>
          </div>
        );
      }
      if (line.startsWith('- ') || line.startsWith('* ')) {
        return <li key={idx} className="text-xs text-zinc-300 ml-4 list-disc my-1">{line.slice(2)}</li>;
      }
      if (line.startsWith('`') && line.endsWith('`')) {
        return <pre key={idx} className="bg-zinc-950 p-2 rounded border border-zinc-850 font-mono text-xs text-amber-400 my-2 overflow-x-auto">{line.replace(/`/g, '')}</pre>;
      }
      return <p key={idx} className="text-xs text-zinc-400 leading-relaxed my-1 min-h-[12px]">{line}</p>;
    });
  };

  const filteredNotes = state.notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase()) ||
    n.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <BookOpenCheck className="text-sky-400 w-8 h-8" /> Scribble Note Pad
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Draft placement notes, prepare code checklists, and create comprehensive study folders.
          </p>
        </div>

        {/* Templates Quick Actions bar */}
        <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-900 p-1 rounded-xl">
          <span className="text-[10px] text-zinc-500 font-bold px-2 uppercase shrink-0">Templates:</span>
          <button
            onClick={() => handleSelectTemplate('cheatSheet')}
            className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
          >
            Cheat Sheet
          </button>
          <button
            onClick={() => handleSelectTemplate('projectDoc')}
            className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
          >
            Project Doc
          </button>
          <button
            onClick={() => handleSelectTemplate('tracker')}
            className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
          >
            Habit Tracker
          </button>
        </div>
      </div>

      {/* Editor Main split workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[500px]">
        {/* Left Side: Note List & Search */}
        <div className="lg:col-span-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-5 shadow-xl flex flex-col justify-between max-h-[600px]">
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="text-white font-bold text-sm flex items-center gap-1.5">
                <BookOpen className="w-4.5 h-4.5 text-zinc-400" /> Draft Scratchpads
              </h3>
              <button
                onClick={handleCreateNewNote}
                className="p-1.5 bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-violet-400 hover:text-white rounded-lg cursor-pointer transition-colors"
                title="Create blank note"
              >
                <Plus className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Search inputs */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-zinc-500" />
              <input
                type="text"
                placeholder="Search scribbles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-zinc-300 pl-10 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:border-violet-500 placeholder-zinc-500"
              />
            </div>

            {/* Listing container */}
            <div className="space-y-1.5 overflow-y-auto max-h-[380px] pr-1">
              {filteredNotes.length === 0 ? (
                <div className="py-12 text-center text-zinc-500 text-xs">
                  No matching scribbles found. Create from templates above.
                </div>
              ) : (
                filteredNotes.map((note) => {
                  const isActive = note.id === activeNoteId;
                  return (
                    <button
                      key={note.id}
                      onClick={() => {
                        setActiveNoteId(note.id);
                        setEditorMode('write');
                      }}
                      className={`w-full flex flex-col p-3 rounded-xl text-left border cursor-pointer transition-all ${
                        isActive
                          ? 'bg-violet-600/10 border-violet-500/50 text-white'
                          : 'bg-zinc-950 border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 w-full">
                        <span className="font-bold text-xs text-white truncate max-w-[80%]">{note.title}</span>
                        <span className="text-[8px] font-bold uppercase font-mono tracking-wider text-violet-400 bg-violet-600/10 px-1.5 py-0.5 rounded border border-violet-500/10 shrink-0">
                          {note.category}
                        </span>
                      </div>
                      <p className="text-[10px] text-zinc-500 mt-1 truncate w-full">{note.content}</p>
                      <span className="text-[8px] font-mono text-zinc-600 mt-2">Updated {note.lastUpdated}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Note Rich Editor / Live Preview */}
        <div className="lg:col-span-8 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between max-h-[600px] overflow-hidden">
          {activeNote ? (
            <div className="flex flex-col justify-between h-full space-y-4">
              {/* Active Workspace Header Bar */}
              <div className="flex justify-between items-center border-b border-zinc-800 pb-3 shrink-0">
                <div className="flex gap-2 w-2/3">
                  <input
                    type="text"
                    value={activeNote.title}
                    onChange={(e) => handleSaveActiveNote({ title: e.target.value })}
                    className="bg-transparent text-white text-base font-extrabold focus:outline-none w-1/2 border-b border-transparent focus:border-zinc-700"
                    placeholder="Note title..."
                  />
                  <input
                    type="text"
                    value={activeNote.category}
                    onChange={(e) => handleSaveActiveNote({ category: e.target.value })}
                    className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1 text-[10px] font-mono text-violet-400 focus:outline-none uppercase w-1/3 text-center"
                    placeholder="CATEGORY"
                  />
                </div>

                <div className="flex items-center gap-1 bg-zinc-950 border border-zinc-800 p-1 rounded-xl">
                  <button
                    onClick={() => setEditorMode('write')}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      editorMode === 'write' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
                    }`}
                    title="Edit raw markdown"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setEditorMode('preview')}
                    className={`p-1.5 rounded-lg cursor-pointer ${
                      editorMode === 'preview' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
                    }`}
                    title="Preview rendered markdown"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => {
                      deleteNote(activeNote.id);
                      addToast(`Scribble note "${activeNote.title}" deleted.`, 'info');
                      const remaining = state.notes.filter(n => n.id !== activeNote.id);
                      if (remaining.length > 0) setActiveNoteId(remaining[0].id);
                    }}
                    className="p-1.5 hover:bg-zinc-800 text-zinc-500 hover:text-rose-400 rounded-lg cursor-pointer"
                    title="Delete scribble"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Text Area vs Live Render */}
              <div className="flex-1 overflow-y-auto">
                {editorMode === 'write' ? (
                  <textarea
                    value={activeNote.content}
                    onChange={(e) => handleSaveActiveNote({ content: e.target.value })}
                    className="w-full h-full bg-transparent text-zinc-300 text-xs focus:outline-none resize-none font-mono placeholder-zinc-600 leading-relaxed min-h-[300px]"
                    placeholder="Support standard bullet points and title headings..."
                  />
                ) : (
                  <div className="space-y-1 p-4 bg-zinc-950/40 rounded-2xl border border-zinc-850 shadow-inner min-h-[300px]">
                    {renderMarkdown(activeNote.content)}
                  </div>
                )}
              </div>

              <div className="text-[10px] text-zinc-500 font-mono text-right pt-2 border-t border-zinc-800/60 shrink-0">
                Last modified: {activeNote.lastUpdated}
              </div>
            </div>
          ) : (
            <div className="py-24 text-center text-zinc-500 text-sm flex flex-col items-center justify-center gap-2 h-full">
              <FileText className="w-12 h-12 text-zinc-700" />
              <span>Select or create a scratchpad scribble note to begin.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
