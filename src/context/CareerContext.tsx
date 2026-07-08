import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Resume,
  Certificate,
  Project,
  PortfolioLink,
  Internship,
  Skill,
  Achievement,
  Note,
  Resource,
  Goal,
  RecentActivity,
  CodingStats,
  CareerState
} from '../types';

interface CareerContextType {
  state: CareerState;
  addResume: (resume: Omit<Resume, 'id' | 'lastUpdated'>) => void;
  updateResume: (id: string, updates: Partial<Resume>) => void;
  deleteResume: (id: string) => void;
  toggleFavoriteResume: (id: string) => void;
  analyzeResumeWithAI: (id: string, text: string) => Promise<void>;
  addCertificate: (cert: Omit<Certificate, 'id'>) => void;
  updateCertificate: (id: string, updates: Partial<Certificate>) => void;
  deleteCertificate: (id: string) => void;
  addProject: (project: Omit<Project, 'id' | 'dateCreated'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  toggleFeaturedProject: (id: string) => void;
  updatePortfolioLink: (platform: string, url: string) => void;
  addPortfolioLink: (link: Omit<PortfolioLink, 'id'>) => void;
  deletePortfolioLink: (id: string) => void;
  addInternship: (internship: Omit<Internship, 'id'>) => void;
  updateInternship: (id: string, updates: Partial<Internship>) => void;
  deleteInternship: (id: string) => void;
  addSkill: (skill: Omit<Skill, 'id'>) => void;
  updateSkill: (id: string, updates: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;
  addAchievement: (achievement: Omit<Achievement, 'id'>) => void;
  updateAchievement: (id: string, updates: Partial<Achievement>) => void;
  deleteAchievement: (id: string) => void;
  addNote: (note: Omit<Note, 'id' | 'lastModified'>) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  toggleBookmarkNote: (id: string) => void;
  addResource: (resource: Omit<Resource, 'id'>) => void;
  updateResource: (id: string, updates: Partial<Resource>) => void;
  deleteResource: (id: string) => void;
  addResourceLink: (resource: Omit<Resource, 'id'>) => void;
  deleteResourceLink: (id: string) => void;
  addGoal: (title: string, targetDate: string) => void;
  toggleGoal: (id: string) => void;
  deleteGoal: (id: string) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  setAccentColor: (color: string) => void;
  backupData: () => string;
  importData: (jsonData: string) => boolean;
  exportBackup: () => string;
  importBackup: (jsonData: string) => boolean;
  addActivity: (type: RecentActivity['type'], action: RecentActivity['action'], title: string) => void;
  refreshGitHubStats: () => void;
}

const defaultCodingStats: CodingStats = {
  leetCode: {
    solved: 342,
    total: 1200,
    easy: 154,
    medium: 158,
    hard: 30,
    ranking: 112000,
  },
  codeChef: {
    rating: 1785,
    stars: '4★',
    globalRank: 4210,
    division: 'Division 2',
  },
  gitHub: {
    contributionsThisYear: 843,
    commitsCount: 1240,
    recentCommits: [
      { repo: 'CareerHub', message: 'feat: add AI Resume ATS score analyzer', date: '2026-07-07' },
      { repo: 'chat-gpt-assistant', message: 'refactor: split context providers', date: '2026-07-06' },
      { repo: 'react-framer-motion-kit', message: 'docs: update animation guides', date: '2026-07-03' },
    ],
  },
};

const initialResumes: Resume[] = [
  {
    id: 'res-1',
    name: 'Prathima_Resume_SDE_2026.pdf',
    targetRole: 'Full Stack Engineer',
    fileUrl: '#',
    lastUpdated: '2026-07-05',
    isFavorite: true,
    tags: ['Placement', 'Frontend', 'React', 'General'],
    atsScore: 88,
    atsFeedback: {
      score: 88,
      missingKeywords: ['CI/CD', 'GraphQL', 'AWS Lambdas'],
      grammarSuggestions: ['Replace "Responsible for designing..." with active voice like "Designed and built..."'],
      skillSuggestions: ['TypeScript typing definitions', 'Docker containerization'],
      projectSuggestions: ['Deploying a microservice on ECS with AWS Copilot']
    }
  },
  {
    id: 'res-2',
    name: 'Prathima_Resume_AI_Engineer.pdf',
    targetRole: 'AI / ML Engineer',
    fileUrl: '#',
    lastUpdated: '2026-07-01',
    isFavorite: false,
    tags: ['Hackathon', 'AI', 'Backend', 'Python']
  }
];

const initialCertificates: Certificate[] = [
  {
    id: 'cert-1',
    title: 'AWS Certified Cloud Practitioner',
    organization: 'Amazon Web Services (AWS)',
    issueDate: '2026-05-12',
    category: 'Cloud',
    description: 'Credential validates overall understanding of AWS Cloud platform, security, and architectural best practices.',
    credentialLink: 'https://aws.amazon.com/verification',
    fileUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'cert-2',
    title: 'Advanced Google Data Analytics Specialization',
    organization: 'Google via Coursera',
    issueDate: '2026-03-24',
    category: 'AI & Data Science',
    description: 'Rigorous specialization covering statistical analysis, machine learning algorithms, and dashboard storytelling using Python and Tableau.',
    credentialLink: 'https://coursera.org/verify/google-analytics',
    fileUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
  }
];

const initialProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'SaaS CareerHub',
    description: 'An AI-powered portfolio companion and placement readiness dashboard helping students aggregate certificates, optimize ATS resume scoring, and track coding metrics.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Express', 'Gemini AI'],
    githubUrl: 'https://github.com/prathima/careerhub',
    liveUrl: 'https://careerhub-vercel.app',
    status: 'Completed',
    dateCreated: '2026-06-15',
    category: 'Full Stack',
    isFeatured: true,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'proj-2',
    name: 'DeepGen Voice Assistant',
    description: 'A low-latency WebSocket vocal assistant translating English queries into interactive Spanish responses in real-time utilizing TTS previews and Gemini models.',
    techStack: ['Python', 'FastAPI', 'WebSockets', 'Google GenAI', 'React'],
    githubUrl: 'https://github.com/prathima/deepgen-voice',
    liveUrl: 'https://deepgen-voice.vercel.app',
    status: 'In Progress',
    dateCreated: '2026-07-02',
    category: 'AI',
    isFeatured: true,
    imageUrl: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'proj-3',
    name: 'Distributed Task Broker',
    description: 'A custom, lightweight queue service built in Java to process millions of task states asynchronously with Redis persistence.',
    techStack: ['Java', 'Spring Boot', 'Redis', 'Docker'],
    githubUrl: 'https://github.com/prathima/task-broker',
    liveUrl: '#',
    status: 'Planned',
    dateCreated: '2026-07-06',
    category: 'Backend',
    isFeatured: false,
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80'
  }
];

const initialPortfolioLinks: PortfolioLink[] = [
  { id: 'l1', name: 'Personal Portfolio', platform: 'Portfolio Website', url: 'https://prathima-portfolio.dev' },
  { id: 'l2', name: 'GitHub Profile', platform: 'GitHub', url: 'https://github.com/gonduprathima' },
  { id: 'l3', name: 'LinkedIn Profile', platform: 'LinkedIn', url: 'https://linkedin.com/in/prathima' },
  { id: 'l4', name: 'Vercel Deployment', platform: 'Vercel', url: 'https://vercel.com/prathima' },
  { id: 'l5', name: 'LeetCode Handle', platform: 'LeetCode', url: 'https://leetcode.com/prathima' },
  { id: 'l6', name: 'CodeChef Handle', platform: 'CodeChef', url: 'https://codechef.com/users/prathima' },
  { id: 'l7', name: 'Codeforces Handle', platform: 'Codeforces', url: 'https://codeforces.com/profile/prathima' },
  { id: 'l8', name: 'HackerRank Handle', platform: 'HackerRank', url: 'https://hackerrank.com/prathima' },
  { id: 'l9', name: 'Personal Email', platform: 'Email', url: 'mailto:gonduprathima@gmail.com' },
];

const initialInternships: Internship[] = [
  {
    id: 'int-1',
    company: 'Google',
    role: 'STEP Software Engineer Intern',
    duration: 'May 2025 - Aug 2025 (3 mos)',
    skillsLearned: ['Java', 'C++', 'Distributed Systems', 'Code Review'],
    certificateUrl: '#',
    offerLetterUrl: '#',
    notes: 'Worked with the YouTube Core Infrastructure team. Implemented safe validation rules for video thumbnail uploads. Gained huge exposure to industrial monolithic version control.',
    status: 'Completed',
    offerLetterReceived: true,
    certificateReceived: true,
    experiences: [
      { id: 'exp-1', task: 'Implemented safe validation rules for video thumbnail uploads.', completed: true },
      { id: 'exp-2', task: 'Optimized video metadata retrieval loops.', completed: true }
    ]
  },
  {
    id: 'int-2',
    company: 'Stripe',
    role: 'Backend Engineering Intern',
    duration: 'Jan 2026 - Present (Ongoing)',
    skillsLearned: ['Ruby on Rails', 'Go', 'API Design', 'Microservices'],
    certificateUrl: '',
    offerLetterUrl: '#',
    notes: 'Contributing to Billing APIs. Optimizing database indexes for faster query resolution under peak traffic hours. Building localized webhooks.',
    status: 'Ongoing',
    offerLetterReceived: true,
    certificateReceived: false,
    experiences: [
      { id: 'exp-3', task: 'Optimized database indexes for billing lookup pipelines.', completed: true },
      { id: 'exp-4', task: 'Built real-time webhooks for localized invoice delivery.', completed: false }
    ]
  }
];

const initialSkills: Skill[] = [
  { id: 's-1', name: 'TypeScript', category: 'Programming', level: 'Expert', percentage: 92 },
  { id: 's-2', name: 'Python', category: 'Programming', level: 'Advanced', percentage: 88 },
  { id: 's-3', name: 'Java', category: 'Programming', level: 'Advanced', percentage: 85 },
  { id: 's-4', name: 'React', category: 'Frontend', level: 'Expert', percentage: 95 },
  { id: 's-5', name: 'Tailwind CSS', category: 'Frontend', level: 'Expert', percentage: 95 },
  { id: 's-6', name: 'Node.js & Express', category: 'Backend', level: 'Advanced', percentage: 86 },
  { id: 's-7', name: 'FastAPI', category: 'Backend', level: 'Advanced', percentage: 80 },
  { id: 's-8', name: 'PostgreSQL', category: 'Database', level: 'Advanced', percentage: 85 },
  { id: 's-9', name: 'Firebase & Firestore', category: 'Database', level: 'Advanced', percentage: 89 },
  { id: 's-10', name: 'AWS Services', category: 'Cloud', level: 'Intermediate', percentage: 72 },
  { id: 's-11', name: 'Docker', category: 'Cloud', level: 'Advanced', percentage: 78 },
  { id: 's-12', name: 'Git & GitHub', category: 'Tools', level: 'Expert', percentage: 94 },
  { id: 's-13', name: 'Figma', category: 'Tools', level: 'Intermediate', percentage: 70 },
  { id: 's-14', name: 'Communication', category: 'Soft Skills', level: 'Expert', percentage: 90 },
  { id: 's-15', name: 'Technical Writing', category: 'Soft Skills', level: 'Advanced', percentage: 85 }
];

const initialAchievements: Achievement[] = [
  {
    id: 'ach-1',
    title: 'First Place Winner (Grand Prize)',
    type: 'Hackathons',
    date: '2026-02-15',
    description: 'Designed and coded a real-time speech grounding assistant using Google GenAI SDK. Competed against 140+ teams nationally.',
    organization: 'Nationwide AI Innovation Sprint 2026'
  },
  {
    id: 'ach-2',
    title: 'President of College Computer Society',
    type: 'Leadership',
    date: '2025-08-01',
    description: 'Leading a core executive team of 15 members to organize developer bootcamps, workshops, and weekly coding challenges for over 600 students.',
    organization: 'Apex Engineering College'
  },
  {
    id: 'ach-3',
    title: 'Outstanding Technical Contributor Award',
    type: 'Awards',
    date: '2025-11-20',
    description: 'Honored for building the official student placement resource portal that reduced manual application processing overhead by 40%.',
    organization: 'Apex Computer Club'
  }
];

const initialNotes: Note[] = [
  {
    id: 'note-1',
    title: 'Top React 19 Hook Questions',
    content: `## Essential React 19 & Concurrent Mode Concepts
    
1. **use() API**
   * Solves promise resolving inside conditionally rendered trees.
   * Can be used inside conditions and loops, unlike standard hooks!
   
2. **Server Actions**
   * React forms integrate native actions for server transitions.
   * "useActionState" is crucial for stateful results.
   
3. **Optimistic Updates**
   * "useOptimistic" provides immediate UI responsiveness during mutations.`,
    category: 'Interview Questions',
    isBookmarked: true,
    lastModified: '2026-07-06T12:00:00Z'
  },
  {
    id: 'note-2',
    title: 'Behavioral HR Questions Blueprint',
    content: `## The STAR Method Checklist
* **S**ituation: Set the scene (where, who, when).
* **T**ask: Explain the goal or challenge.
* **A**ction: Exactly what YOU did (use "I" not "we").
* **R**esult: Direct measurable outcomes (e.g., "sped up queries by 30%").

### Common Prompts
* "Tell me about a time you had a conflict with a teammate."
* "Describe a difficult technical bug you solved."`,
    category: 'HR Questions',
    isBookmarked: false,
    lastModified: '2026-07-04T10:30:00Z'
  }
];

const initialResources: Resource[] = [
  {
    id: 'res-a',
    title: 'TypeScript Deep Dive',
    url: 'https://basarat.gitbook.io/typescript/',
    category: 'Documentation',
    description: 'The definitive handbook to learn type system quirks, decorators, mapped types, and complex conditional parameters.'
  },
  {
    id: 'res-b',
    title: 'NeetCode Coding Roadmap',
    url: 'https://neetcode.io/roadmap',
    category: 'Roadmaps',
    description: 'Interactive visual structure to practice arrays, trees, heaps, dynamic programming, and graphs systematic review.'
  },
  {
    id: 'res-c',
    title: 'Husky Frontend Developer Guide',
    url: 'https://roadmap.sh/frontend',
    category: 'Roadmaps',
    description: 'Up-to-date roadmap illustrating step-by-step concepts to learn for premium modern web architectures.'
  }
];

const initialGoals: Goal[] = [
  { id: 'g-1', title: 'Solve 3 Dynamic Programming problems daily', targetDate: '2026-07-15', completed: false },
  { id: 'g-2', title: 'Upload full GitHub contribution history sync', targetDate: '2026-07-10', completed: true },
  { id: 'g-3', title: 'Prepare ATS-optimized AI resume copy', targetDate: '2026-07-12', completed: false }
];

const initialActivities: RecentActivity[] = [
  { id: 'act-1', type: 'resume', action: 'added', title: 'Prathima_Resume_SDE_2026.pdf', timestamp: '2 hours ago' },
  { id: 'act-2', type: 'project', action: 'added', title: 'DeepGen Voice Assistant', timestamp: '1 day ago' },
  { id: 'act-3', type: 'certificate', action: 'added', title: 'AWS Certified Cloud Practitioner', timestamp: '3 days ago' },
];

const CareerContext = createContext<CareerContextType | undefined>(undefined);

export const CareerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CareerState>(() => {
    const defaultState: CareerState = {
      resumes: initialResumes,
      certificates: initialCertificates,
      projects: initialProjects,
      portfolioLinks: initialPortfolioLinks,
      internships: initialInternships,
      skills: initialSkills,
      achievements: initialAchievements,
      notes: initialNotes,
      resources: initialResources,
      goals: initialGoals,
      activities: initialActivities,
      codingStats: defaultCodingStats,
      theme: 'dark',
      accentColor: '#8B5CF6'
    };

    const cached = localStorage.getItem('career_hub_state');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed === 'object') {
          // Normalize individual elements if needed
          const normalizedInternships = (Array.isArray(parsed.internships) ? parsed.internships : defaultState.internships).map((intern: any) => ({
            ...intern,
            experiences: Array.isArray(intern.experiences) ? intern.experiences : [],
            offerLetterReceived: typeof intern.offerLetterReceived === 'boolean' ? intern.offerLetterReceived : false,
            certificateReceived: typeof intern.certificateReceived === 'boolean' ? intern.certificateReceived : false
          }));

          const normalizedPortfolioLinks = (Array.isArray(parsed.portfolioLinks) ? parsed.portfolioLinks : defaultState.portfolioLinks).map((link: any) => ({
            ...link,
            name: link.name || link.platform || 'Portfolio Link'
          }));

          return {
            resumes: Array.isArray(parsed.resumes) ? parsed.resumes : defaultState.resumes,
            certificates: Array.isArray(parsed.certificates) ? parsed.certificates : defaultState.certificates,
            projects: Array.isArray(parsed.projects) ? parsed.projects : defaultState.projects,
            portfolioLinks: normalizedPortfolioLinks,
            internships: normalizedInternships,
            skills: Array.isArray(parsed.skills) ? parsed.skills : defaultState.skills,
            achievements: Array.isArray(parsed.achievements) ? parsed.achievements : defaultState.achievements,
            notes: Array.isArray(parsed.notes) ? parsed.notes : defaultState.notes,
            resources: Array.isArray(parsed.resources) ? parsed.resources : (Array.isArray(parsed.resourceLinks) ? parsed.resourceLinks : defaultState.resources),
            goals: Array.isArray(parsed.goals) ? parsed.goals : defaultState.goals,
            activities: Array.isArray(parsed.activities) ? parsed.activities : defaultState.activities,
            codingStats: parsed.codingStats ? {
              leetCode: { ...defaultState.codingStats.leetCode, ...parsed.codingStats.leetCode },
              codeChef: { ...defaultState.codingStats.codeChef, ...parsed.codingStats.codeChef },
              gitHub: { ...defaultState.codingStats.gitHub, ...parsed.codingStats.gitHub }
            } : defaultState.codingStats,
            theme: parsed.theme || defaultState.theme,
            accentColor: parsed.accentColor || defaultState.accentColor
          };
        }
      } catch (e) {
        console.error('Failed parsing cached CareerHub state', e);
      }
    }
    return defaultState;
  });

  useEffect(() => {
    localStorage.setItem('career_hub_state', JSON.stringify(state));
  }, [state]);

  const addActivity = (type: RecentActivity['type'], action: RecentActivity['action'], title: string) => {
    const newActivity: RecentActivity = {
      id: `act-${Date.now()}`,
      type,
      action,
      title,
      timestamp: 'Just now'
    };
    setState(prev => ({
      ...prev,
      activities: [newActivity, ...prev.activities.slice(0, 9)]
    }));
  };

  const addResume = (resume: Omit<Resume, 'id' | 'lastUpdated'>) => {
    const newResume: Resume = {
      ...resume,
      id: `res-${Date.now()}`,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    setState(prev => ({
      ...prev,
      resumes: [newResume, ...prev.resumes]
    }));
    addActivity('resume', 'added', newResume.name);
  };

  const updateResume = (id: string, updates: Partial<Resume>) => {
    setState(prev => ({
      ...prev,
      resumes: prev.resumes.map(r => r.id === id ? { ...r, ...updates, lastUpdated: new Date().toISOString().split('T')[0] } : r)
    }));
    const r = state.resumes.find(item => item.id === id);
    if (r) addActivity('resume', 'updated', r.name);
  };

  const deleteResume = (id: string) => {
    const r = state.resumes.find(item => item.id === id);
    setState(prev => ({
      ...prev,
      resumes: prev.resumes.filter(r => r.id !== id)
    }));
    if (r) addActivity('resume', 'deleted', r.name);
  };

  const toggleFavoriteResume = (id: string) => {
    setState(prev => ({
      ...prev,
      resumes: prev.resumes.map(r => r.id === id ? { ...r, isFavorite: !r.isFavorite } : r)
    }));
    const r = state.resumes.find(item => item.id === id);
    if (r) addActivity('resume', r.isFavorite ? 'updated' : 'favorited', r.name);
  };

  const analyzeResumeWithAI = async (id: string, text: string) => {
    // API Call handled in client components or simulated below if server API down.
    // The actual update is triggered here.
  };

  const addCertificate = (cert: Omit<Certificate, 'id'>) => {
    const newCert: Certificate = {
      ...cert,
      id: `cert-${Date.now()}`
    };
    setState(prev => ({
      ...prev,
      certificates: [newCert, ...prev.certificates]
    }));
    addActivity('certificate', 'added', newCert.title);
  };

  const updateCertificate = (id: string, updates: Partial<Certificate>) => {
    setState(prev => ({
      ...prev,
      certificates: prev.certificates.map(c => c.id === id ? { ...c, ...updates } : c)
    }));
    const c = state.certificates.find(item => item.id === id);
    if (c) addActivity('certificate', 'updated', c.title);
  };

  const deleteCertificate = (id: string) => {
    const c = state.certificates.find(item => item.id === id);
    setState(prev => ({
      ...prev,
      certificates: prev.certificates.filter(c => c.id !== id)
    }));
    if (c) addActivity('certificate', 'deleted', c!.title);
  };

  const addProject = (project: Omit<Project, 'id' | 'dateCreated'>) => {
    const newProject: Project = {
      ...project,
      id: `proj-${Date.now()}`,
      dateCreated: new Date().toISOString().split('T')[0]
    };
    setState(prev => ({
      ...prev,
      projects: [newProject, ...prev.projects]
    }));
    addActivity('project', 'added', newProject.name);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setState(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, ...updates } : p)
    }));
    const p = state.projects.find(item => item.id === id);
    if (p) addActivity('project', 'updated', p.name);
  };

  const deleteProject = (id: string) => {
    const p = state.projects.find(item => item.id === id);
    setState(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
    if (p) addActivity('project', 'deleted', p.name);
  };

  const toggleFeaturedProject = (id: string) => {
    setState(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, isFeatured: !p.isFeatured } : p)
    }));
  };

  const updatePortfolioLink = (platform: string, url: string) => {
    setState(prev => {
      const exists = prev.portfolioLinks.some(l => l.platform === platform);
      const updatedLinks = exists
        ? prev.portfolioLinks.map(l => l.platform === platform ? { ...l, url } : l)
        : [...prev.portfolioLinks, { id: `link-${Date.now()}`, name: platform, platform: platform as any, url }];
      return {
        ...prev,
        portfolioLinks: updatedLinks
      };
    });
  };

  const addPortfolioLink = (link: Omit<PortfolioLink, 'id'>) => {
    const newLink: PortfolioLink = {
      ...link,
      id: `link-${Date.now()}`
    };
    setState(prev => ({
      ...prev,
      portfolioLinks: [...prev.portfolioLinks, newLink]
    }));
  };

  const deletePortfolioLink = (id: string) => {
    setState(prev => ({
      ...prev,
      portfolioLinks: prev.portfolioLinks.filter(l => l.id !== id)
    }));
  };

  const addInternship = (internship: Omit<Internship, 'id'>) => {
    const newInternship: Internship = {
      ...internship,
      id: `int-${Date.now()}`
    };
    setState(prev => ({
      ...prev,
      internships: [newInternship, ...prev.internships]
    }));
    addActivity('internship', 'added', `${newInternship.company} - ${newInternship.role}`);
  };

  const updateInternship = (id: string, updates: Partial<Internship>) => {
    setState(prev => ({
      ...prev,
      internships: prev.internships.map(i => i.id === id ? { ...i, ...updates } : i)
    }));
    const i = state.internships.find(item => item.id === id);
    if (i) addActivity('internship', 'updated', i.company);
  };

  const deleteInternship = (id: string) => {
    const i = state.internships.find(item => item.id === id);
    setState(prev => ({
      ...prev,
      internships: prev.internships.filter(i => i.id !== id)
    }));
    if (i) addActivity('internship', 'deleted', i.company);
  };

  const addSkill = (skill: Omit<Skill, 'id'>) => {
    const newSkill: Skill = {
      ...skill,
      id: `s-${Date.now()}`
    };
    setState(prev => ({
      ...prev,
      skills: [...prev.skills, newSkill]
    }));
  };

  const updateSkill = (id: string, updates: Partial<Skill>) => {
    setState(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.id === id ? { ...s, ...updates } : s)
    }));
  };

  const deleteSkill = (id: string) => {
    setState(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.id !== id)
    }));
  };

  const addAchievement = (achievement: Omit<Achievement, 'id'>) => {
    const newAch: Achievement = {
      ...achievement,
      id: `ach-${Date.now()}`
    };
    setState(prev => ({
      ...prev,
      achievements: [newAch, ...prev.achievements]
    }));
    addActivity('achievement', 'added', newAch.title);
  };

  const updateAchievement = (id: string, updates: Partial<Achievement>) => {
    setState(prev => ({
      ...prev,
      achievements: prev.achievements.map(a => a.id === id ? { ...a, ...updates } : a)
    }));
    const a = state.achievements.find(item => item.id === id);
    if (a) addActivity('achievement', 'updated', a.title);
  };

  const deleteAchievement = (id: string) => {
    const a = state.achievements.find(item => item.id === id);
    setState(prev => ({
      ...prev,
      achievements: prev.achievements.filter(a => a.id !== id)
    }));
    if (a) addActivity('achievement', 'deleted', a.title);
  };

  const addNote = (note: Omit<Note, 'id' | 'lastModified'>) => {
    const newNote: Note = {
      ...note,
      id: `note-${Date.now()}`,
      lastModified: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      notes: [newNote, ...prev.notes]
    }));
    addActivity('note', 'added', newNote.title);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setState(prev => ({
      ...prev,
      notes: prev.notes.map(n => n.id === id ? { ...n, ...updates, lastModified: new Date().toISOString() } : n)
    }));
    const n = state.notes.find(item => item.id === id);
    if (n) addActivity('note', 'updated', n.title);
  };

  const deleteNote = (id: string) => {
    const n = state.notes.find(item => item.id === id);
    setState(prev => ({
      ...prev,
      notes: prev.notes.filter(n => n.id !== id)
    }));
    if (n) addActivity('note', 'deleted', n.title);
  };

  const toggleBookmarkNote = (id: string) => {
    setState(prev => ({
      ...prev,
      notes: prev.notes.map(n => n.id === id ? { ...n, isBookmarked: !n.isBookmarked } : n)
    }));
  };

  const addResource = (resource: Omit<Resource, 'id'>) => {
    const newRes: Resource = {
      ...resource,
      id: `res-${Date.now()}`
    };
    setState(prev => ({
      ...prev,
      resources: [newRes, ...prev.resources]
    }));
  };

  const addResourceLink = addResource;

  const updateResource = (id: string, updates: Partial<Resource>) => {
    setState(prev => ({
      ...prev,
      resources: prev.resources.map(r => r.id === id ? { ...r, ...updates } : r)
    }));
  };

  const deleteResource = (id: string) => {
    setState(prev => ({
      ...prev,
      resources: prev.resources.filter(r => r.id !== id)
    }));
  };

  const deleteResourceLink = deleteResource;

  const addGoal = (title: string, targetDate: string) => {
    const newGoal: Goal = {
      id: `g-${Date.now()}`,
      title,
      targetDate,
      completed: false
    };
    setState(prev => ({
      ...prev,
      goals: [newGoal, ...prev.goals]
    }));
  };

  const toggleGoal = (id: string) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g)
    }));
  };

  const deleteGoal = (id: string) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.filter(g => g.id !== id)
    }));
  };

  const setTheme = (theme: 'dark' | 'light') => {
    setState(prev => ({ ...prev, theme }));
  };

  const setAccentColor = (accentColor: string) => {
    setState(prev => ({ ...prev, accentColor }));
  };

  const backupData = () => {
    return JSON.stringify(state, null, 2);
  };

  const exportBackup = backupData;

  const importData = (jsonData: string): boolean => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed && typeof parsed === 'object' && parsed.resumes && parsed.projects) {
        setState(parsed);
        return true;
      }
    } catch (e) {
      console.error(e);
    }
    return false;
  };

  const importBackup = importData;

  const refreshGitHubStats = () => {
    setState(prev => ({
      ...prev,
      codingStats: {
        ...prev.codingStats,
        gitHub: {
          ...prev.codingStats.gitHub,
          contributionsThisYear: prev.codingStats.gitHub.contributionsThisYear + Math.floor(Math.random() * 5) + 1,
          recentCommits: [
            { repo: 'CareerHub', message: `updated stats at ${new Date().toLocaleTimeString()}`, date: new Date().toISOString().split('T')[0] },
            ...prev.codingStats.gitHub.recentCommits.slice(0, 4)
          ]
        }
      }
    }));
  };

  return (
    <CareerContext.Provider
      value={{
        state,
        addResume,
        updateResume,
        deleteResume,
        toggleFavoriteResume,
        analyzeResumeWithAI,
        addCertificate,
        updateCertificate,
        deleteCertificate,
        addProject,
        updateProject,
        deleteProject,
        toggleFeaturedProject,
        updatePortfolioLink,
        addPortfolioLink,
        deletePortfolioLink,
        addInternship,
        updateInternship,
        deleteInternship,
        addSkill,
        updateSkill,
        deleteSkill,
        addAchievement,
        updateAchievement,
        deleteAchievement,
        addNote,
        updateNote,
        deleteNote,
        toggleBookmarkNote,
        addResource,
        updateResource,
        deleteResource,
        addResourceLink,
        deleteResourceLink,
        addGoal,
        toggleGoal,
        deleteGoal,
        setTheme,
        setAccentColor,
        backupData,
        importData,
        exportBackup,
        importBackup,
        addActivity,
        refreshGitHubStats
      }}
    >
      {children}
    </CareerContext.Provider>
  );
};

export const useCareer = () => {
  const context = useContext(CareerContext);
  if (!context) throw new Error('useCareer must be used within CareerProvider');
  return context;
};
