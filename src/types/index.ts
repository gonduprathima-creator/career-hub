export interface Resume {
  id: string;
  name: string;
  targetRole: string;
  fileUrl: string;
  lastUpdated: string;
  isFavorite: boolean;
  tags: string[];
  atsScore?: number;
  atsFeedback?: {
    score: number;
    missingKeywords: string[];
    grammarSuggestions: string[];
    skillSuggestions: string[];
    projectSuggestions: string[];
  };
}

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  category: string;
  description: string;
  credentialLink: string;
  fileUrl: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  dateCreated: string;
  category: string;
  isFeatured: boolean;
  imageUrl: string;
}

export interface PortfolioLink {
  id: string;
  name: string;
  platform: string;
  url: string;
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  status: 'Completed' | 'Ongoing' | 'Upcoming';
  skillsLearned?: string[];
  certificateUrl?: string;
  offerLetterUrl?: string;
  notes?: string;
  offerLetterReceived?: boolean;
  certificateReceived?: boolean;
  experiences?: {
    id: string;
    task: string;
    completed: boolean;
  }[];
}

export interface Skill {
  id: string;
  name: string;
  category: 'Programming' | 'Frontend' | 'Backend' | 'Database' | 'Cloud' | 'Tools' | 'Soft Skills';
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  percentage: number;
}

export interface Achievement {
  id: string;
  title: string;
  type: 'Hackathons' | 'Competitions' | 'College Events' | 'Leadership' | 'Volunteer Work' | 'Workshops' | 'Awards';
  date: string;
  description: string;
  organization: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: 'Placement Notes' | 'Interview Questions' | 'HR Questions' | 'Coding Problems' | 'Personal Goals' | 'Bookmarks';
  isBookmarked: boolean;
  lastModified: string;
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  category: 'YouTube' | 'Documentation' | 'Roadmaps' | 'Blogs' | 'PDFs' | 'Google Drive';
  description: string;
}

export interface Goal {
  id: string;
  title: string;
  targetDate: string;
  completed: boolean;
}

export interface RecentActivity {
  id: string;
  type: 'resume' | 'certificate' | 'project' | 'internship' | 'achievement' | 'note';
  action: 'added' | 'updated' | 'deleted' | 'analyzed' | 'favorited';
  title: string;
  timestamp: string;
}

export interface CodingStats {
  leetCode: {
    solved: number;
    total: number;
    easy: number;
    medium: number;
    hard: number;
    ranking: number;
  };
  codeChef: {
    rating: number;
    stars: string;
    globalRank: number;
    division: string;
  };
  gitHub: {
    contributionsThisYear: number;
    commitsCount: number;
    recentCommits: {
      repo: string;
      message: string;
      date: string;
    }[];
  };
}

export interface CareerState {
  resumes: Resume[];
  certificates: Certificate[];
  projects: Project[];
  portfolioLinks: PortfolioLink[];
  internships: Internship[];
  skills: Skill[];
  achievements: Achievement[];
  notes: Note[];
  resources: Resource[];
  goals: Goal[];
  activities: RecentActivity[];
  codingStats: CodingStats;
  theme: 'dark' | 'light';
  accentColor: string;
}
