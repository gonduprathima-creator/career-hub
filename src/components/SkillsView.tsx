import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Award,
  CheckCircle,
  Plus,
  Trash2,
  Sliders,
  TrendingUp,
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { useCareer } from '../context/CareerContext';
import { Skill } from '../types';

interface SkillsViewProps {
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export const SkillsView: React.FC<SkillsViewProps> = ({ addToast }) => {
  const { state, addSkill, updateSkill, deleteSkill } = useCareer();
  const [activeTab, setActiveTab] = useState<'sde' | 'soft'>('sde');

  // Add new skill form states
  const [name, setName] = useState('');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Expert'>('Intermediate');
  const [percentage, setPercentage] = useState(75);
  const [category, setCategory] = useState<'SDE Core' | 'Soft Skills' | 'Programming Languages' | 'Web Frameworks'>('SDE Core');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addSkill({
      name,
      level,
      percentage: Number(percentage),
      category
    });

    addToast(`Skill "${name}" added to matrix!`, 'success');
    setName('');
    setPercentage(75);
  };

  const handleIncreaseLevel = (skill: Skill) => {
    const newPercent = Math.min(skill.percentage + 5, 100);
    const newLevel = newPercent >= 85 ? 'Expert' : newPercent >= 50 ? 'Intermediate' : 'Beginner';
    updateSkill(skill.id, { percentage: newPercent, level: newLevel });
  };

  const handleDecreaseLevel = (skill: Skill) => {
    const newPercent = Math.max(skill.percentage - 5, 0);
    const newLevel = newPercent >= 85 ? 'Expert' : newPercent >= 50 ? 'Intermediate' : 'Beginner';
    updateSkill(skill.id, { percentage: newPercent, level: newLevel });
  };

  const filteredSkills = state.skills.filter(s => {
    if (activeTab === 'sde') {
      return s.category !== 'Soft Skills';
    } else {
      return s.category === 'Soft Skills';
    }
  });

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Sparkles className="text-violet-400 w-8 h-8" /> SDE Skills Matrix
          </h1>
          <p className="text-zinc-400 text-sm mt-1">
            Audit core computer science subjects, programming proficiencies, and professional soft skills.
          </p>
        </div>

        {/* Categories Tab Swapper */}
        <div className="bg-zinc-900 border border-zinc-800 p-1 rounded-xl flex self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('sde')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeTab === 'sde' ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            SDE Core & Tech
          </button>
          <button
            onClick={() => setActiveTab('soft')}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeTab === 'soft' ? 'bg-violet-600 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Soft Skills
          </button>
        </div>
      </div>

      {/* Main layout: Skills progress cards + add sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Skills progress meters */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-xl space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-3 flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-violet-400" /> Proficiencies Levels
            </h3>

            <div className="space-y-6">
              {filteredSkills.map((skill) => (
                <div key={skill.id} className="group">
                  <div className="flex justify-between items-center text-sm font-semibold mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-extrabold">{skill.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-500 font-mono">
                        {skill.level}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-violet-400 font-bold font-mono">{skill.percentage}%</span>

                      {/* Interactive adjust levels */}
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleDecreaseLevel(skill)}
                          className="w-5 h-5 bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white rounded flex items-center justify-center text-xs font-bold hover:bg-zinc-800 cursor-pointer"
                        >
                          -
                        </button>
                        <button
                          onClick={() => handleIncreaseLevel(skill)}
                          className="w-5 h-5 bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white rounded flex items-center justify-center text-xs font-bold hover:bg-zinc-800 cursor-pointer"
                        >
                          +
                        </button>
                        <button
                          onClick={() => {
                            deleteSkill(skill.id);
                            addToast(`Skill "${skill.name}" removed.`, 'info');
                          }}
                          className="p-1 text-zinc-500 hover:text-rose-400 rounded cursor-pointer"
                          title="Remove skill"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Meter line */}
                  <div className="w-full bg-zinc-950 rounded-full h-2.5 overflow-hidden border border-zinc-850">
                    <div
                      className="bg-gradient-to-r from-violet-600 to-indigo-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${skill.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Append skill form */}
        <div className="lg:col-span-4 bg-zinc-900 p-6 rounded-3xl border border-zinc-800 shadow-xl self-start">
          <h3 className="text-lg font-bold text-white mb-4 border-b border-zinc-800 pb-3 flex items-center gap-1.5">
            <Award className="w-5 h-5 text-amber-400" /> Record New Skill
          </h3>

          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="text-zinc-400 text-xs font-bold block mb-1">Skill Label</label>
              <input
                type="text"
                placeholder="e.g. System Design, React"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500"
                required
              />
            </div>

            <div>
              <label className="text-zinc-400 text-xs font-bold block mb-1">Domain Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none cursor-pointer"
              >
                <option value="SDE Core">SDE Core (DSA, DBMS, OS)</option>
                <option value="Programming Languages">Programming Languages</option>
                <option value="Web Frameworks">Web Frameworks</option>
                <option value="Soft Skills">Soft Skills & Leadership</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs text-zinc-400 mb-1">
                <span>Subject Competency</span>
                <span className="font-bold text-white">{percentage}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={percentage}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPercentage(val);
                  setLevel(val >= 85 ? 'Expert' : val >= 50 ? 'Intermediate' : 'Beginner');
                }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1 shadow-lg shadow-violet-600/15"
            >
              <Plus className="w-4 h-4" /> Save Skill
            </button>
          </form>

          <div className="mt-6 p-4 bg-zinc-950/60 rounded-xl border border-zinc-850/60 text-xs text-zinc-500 leading-relaxed">
            🎓 **SDE Requirements Tip**: Recruiters heavily evaluate OS principles, computer networking stacks, and standard relational database structures in SDE general screenings. Keep these scores updated!
          </div>
        </div>
      </div>
    </div>
  );
};
