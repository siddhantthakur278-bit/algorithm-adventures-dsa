import React from 'react';
import {
  Sparkles,
  Trophy,
  GraduationCap,
  UserCheck,
  GitBranch,
  BookOpen,
  Compass,
  Gauge,
  Cpu,
  Swords,
  Briefcase,
  Bug,
  Code2,
  Video,
  Zap,
  Package,
  Layers,
  Globe,
  FileSpreadsheet,
  Database,
  Calculator,
  Sigma,
  MessagesSquare,
  Target,
  LayoutDashboard,
  Terminal,
  Table2,
  Ghost,
  AlertTriangle,
  Award,
  Puzzle,
  Flame,
  Sliders,
  Activity,
  ShoppingBag,
  Brain,
  CheckSquare,
  Calendar,
  Map,
  Shield,
  Link2,
  Bot,
  Network,
  Server,
} from 'lucide-react';
import type { ActiveSaga } from '../context/CourseContext';

export interface SagaNavItem {
  id: string;
  label: string;
  shortLabel?: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  highlight?: boolean;
}

export interface SagaNavGroup {
  label: string;
  items: SagaNavItem[];
}

export interface SagaConfig {
  id: ActiveSaga;
  selectorLabel: string;
  selectorBadge: string;
  brandTitle: string;
  brandShortTitle: string;
  brandBadge: string;
  subtitle: string;
  emoji: string;
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string;
  bgClass: string;
  accentPrimary: string;
  accentSecondary: string;
  defaultTab: string;
  navGroups: SagaNavGroup[];
}

export const DEFAULT_SAGA_TABS: Record<ActiveSaga, string> = {
  dsa: 'home',
  sql: 'belts',
  prisma: 'quest',
  'linear-algebra': 'chapters',
  calculus: 'practice',
  'discrete-math': 'lectures',
  dba: 'lectures',
  'system-design': 'lectures',
  'ml-ai': 'lectures',
  'crypto-blockchain': 'lectures',
  'web-dev': 'chapters',
  'python-dsa': 'chapters',
  roadmap: 'phases',
  'agent-os': 'overview',
};

export const SAGA_CONFIGS: Record<ActiveSaga, SagaConfig> = {
  dsa: {
    id: 'dsa',
    selectorLabel: 'Advanced DSA Masterclass',
    selectorBadge: 'Core',
    brandTitle: 'Algorithm Adventures',
    brandShortTitle: 'Algorithm Adventures',
    brandBadge: 'DSA Studio',
    subtitle: 'Gamified Data Structures, Core CS Tracks & Competitive Quests',
    emoji: '⚡',
    icon: Sparkles,
    colorClass: 'text-amber-400',
    bgClass: 'bg-amber-400/10',
    accentPrimary: '#8B5CF6',
    accentSecondary: '#38BDF8',
    defaultTab: 'home',
    navGroups: [
      {
        label: 'Curriculum & Live Track',
        items: [
          { id: 'home', label: 'Command Center Home', shortLabel: 'Home', icon: LayoutDashboard, badge: 'Overview', highlight: true },
          { id: 'problems', label: '1,000+ Problem Library', shortLabel: 'Problems', icon: BookOpen, badge: '1,010 FAANG', highlight: true },
          { id: 'strivers-sheet', label: "Striver's A2Z Sheet & Theory", shortLabel: 'A2Z Sheet', icon: Target, badge: '346 Qs', highlight: true },
          { id: 'quest', label: 'Daily POTD Quests', shortLabel: 'Quests', icon: Sparkles, badge: '5 AM' },
          { id: 'leaderboard', label: 'World Leaderboard', shortLabel: 'Leaderboard', icon: Trophy, badge: 'Live' },
          { id: 'chat', label: 'Community & Voice Chat', shortLabel: 'Chat', icon: MessagesSquare, badge: 'Voice', highlight: true },
          { id: 'syllabus', label: 'CS 201 Syllabus', shortLabel: 'Syllabus', icon: GraduationCap, badge: '10-Mod' },
          { id: 'profile', label: 'My Work & Live Stats', shortLabel: 'Profile', icon: UserCheck, badge: 'GH • CF' },
        ],
      },
      {
        label: 'Studios & Compilers',
        items: [
          { id: 'lecture-studio', label: 'Core CS Subjects & Studio', shortLabel: 'Studio', icon: Video, badge: '20 Tracks', highlight: true },
          { id: 'ide', label: 'Python 3 Studio IDE', shortLabel: 'IDE', icon: Code2, badge: 'VS Code' },
          { id: 'hightech', label: 'High-Tech Cyber Lab', shortLabel: 'Cyber Lab', icon: Cpu, badge: 'Wasm' },
          { id: 'visualizer', label: 'Algorithm Visualizer', shortLabel: 'Visualizer', icon: Compass, badge: '8 Modes' },
          { id: 'benchmark', label: 'Big-O Profiler', shortLabel: 'Big-O', icon: Gauge, badge: 'Speed' },
        ],
      },
      {
        label: 'Arenas & Challenges',
        items: [
          { id: 'duel', label: '1v1 Code Duel', shortLabel: 'Duel', icon: Swords, badge: 'VS Bugsy' },
          { id: 'interview', label: 'FAANG Mock Interview', shortLabel: 'Interview', icon: Briefcase, badge: 'Live' },
          { id: 'bughunt', label: 'Bug Hunt Arena', shortLabel: 'Bug Hunt', icon: Bug, badge: '5 Bugs' },
          { id: 'blitz', label: 'Speed Blitz 60s', shortLabel: 'Blitz', icon: Zap, badge: '60s' },
          { id: 'boss', label: 'Boss Battle', shortLabel: 'Boss', icon: Trophy, badge: 'Final' },
        ],
      },
      {
        label: 'Arsenal & Reference',
        items: [
          { id: 'skilltree', label: 'RPG Skill Tree', shortLabel: 'Skill Tree', icon: GitBranch, badge: 'Spheres' },
          { id: 'theory', label: 'Interactive Theory', shortLabel: 'Theory', icon: BookOpen },
          { id: 'inventory', label: 'Loot & Arsenal', shortLabel: 'Loot', icon: Package },
          { id: 'flashcards', label: 'Power Flashcards', shortLabel: 'Cards', icon: Layers, badge: 'SRS' },
          { id: 'codeforces', label: 'Codeforces Live', shortLabel: 'CF', icon: Globe },
          { id: 'cheatsheet', label: 'Mega Cheat Sheets', shortLabel: 'Cheats', icon: FileSpreadsheet },
        ],
      },
    ],
  },

  sql: {
    id: 'sql',
    selectorLabel: 'SQL (PostgreSQL 16)',
    selectorBadge: '80 Belts',
    brandTitle: 'SQL & Data Engineering',
    brandShortTitle: 'SQL & Postgres 16',
    brandBadge: 'PostgreSQL 16',
    subtitle: '80 Belts • Live SQL Runner • EXPLAIN Planner • 13 Comic Chapters',
    emoji: '🗄️',
    icon: Database,
    colorClass: 'text-amber-400',
    bgClass: 'bg-amber-400/10',
    accentPrimary: '#F59E0B',
    accentSecondary: '#10B981',
    defaultTab: 'belts',
    navGroups: [
      {
        label: 'SQL Practice & Sandbox',
        items: [
          { id: 'belts', label: '80 Classic Belts', shortLabel: '80 Belts', icon: Trophy, badge: 'White → Black', highlight: true },
          { id: 'studio', label: 'SQL Query Studio', shortLabel: 'Query Studio', icon: Terminal, badge: 'Live Runner', highlight: true },
          { id: 'explain', label: 'EXPLAIN Query Planner', shortLabel: 'EXPLAIN Plan', icon: Gauge, badge: 'Cost Tree' },
          { id: 'dataset', label: 'Practice Dataset', shortLabel: 'Datasets', icon: Table2, badge: '3 Tables' },
        ],
      },
      {
        label: 'Relational Theory & Trials',
        items: [
          { id: 'chapters', label: '13 Comic Chapters', shortLabel: 'Chapters', icon: BookOpen, badge: 'Theory & MCQ', highlight: true },
          { id: 'nully', label: "Nully's NULL Chamber", shortLabel: 'NULL Lab', icon: Ghost, badge: '3-Valued' },
          { id: 'normalization', label: 'Normalization & 3NF', shortLabel: '3NF / BCNF', icon: Layers, badge: 'Forms' },
          { id: 'errors', label: 'SQL Error Encyclopedia', shortLabel: 'Errors', icon: AlertTriangle, badge: 'Traps' },
          { id: 'boss', label: 'PostgreSQL Boss Battle', shortLabel: 'Boss', icon: Swords, badge: 'Final Test' },
        ],
      },
    ],
  },

  prisma: {
    id: 'prisma',
    selectorLabel: 'Prisma ORM v7',
    selectorBadge: 'v7 Capstone',
    brandTitle: 'Prisma ORM v7 Studio',
    brandShortTitle: 'Prisma ORM v7',
    brandBadge: 'ORM v7',
    subtitle: 'Node.js • Type-Safe Schema & Queries • 14 Quests • Capstone',
    emoji: '◈',
    icon: Code2,
    colorClass: 'text-cyan-400',
    bgClass: 'bg-cyan-400/10',
    accentPrimary: '#06B6D4',
    accentSecondary: '#6366F1',
    defaultTab: 'quest',
    navGroups: [
      {
        label: 'Prisma Curriculum & Sandbox',
        items: [
          { id: 'quest', label: '14 Quest Levels', shortLabel: 'Quests', icon: Map, badge: '14 Levels', highlight: true },
          { id: 'playground', label: 'Schema & Query Playground', shortLabel: 'Playground', icon: Code2, badge: 'Live Studio', highlight: true },
          { id: 'boss', label: 'ORM Boss Battles', shortLabel: 'Boss Battles', icon: Swords, badge: 'Challenges' },
        ],
      },
      {
        label: 'Revision & Certification',
        items: [
          { id: 'puzzles', label: 'Word Search & Match Lab', shortLabel: 'Puzzles', icon: Puzzle, badge: '16x16 Grid' },
          { id: 'flashcards', label: '43 Active Recall Cards', shortLabel: 'Flashcards', icon: Layers, badge: '43 Cards' },
          { id: 'posters', label: 'Architecture Posters', shortLabel: 'Posters', icon: FileSpreadsheet, badge: 'Cheats' },
          { id: 'certificate', label: 'Prisma v7 Certificate', shortLabel: 'Certificate', icon: Award, badge: 'Verified' },
        ],
      },
    ],
  },

  'linear-algebra': {
    id: 'linear-algebra',
    selectorLabel: 'Linear Algebra & 3D Math',
    selectorBadge: 'Maths',
    brandTitle: 'Linear Algebra Universe',
    brandShortTitle: 'Linear Algebra',
    brandBadge: '20 Chapters',
    subtitle: 'Matrices • Eigenvalues • SVD • Four Fundamental Subspaces',
    emoji: '📐',
    icon: Calculator,
    colorClass: 'text-emerald-400',
    bgClass: 'bg-emerald-400/10',
    accentPrimary: '#10B981',
    accentSecondary: '#FBBF24',
    defaultTab: 'chapters',
    navGroups: [
      {
        label: 'Theory & Interactive Lab',
        items: [
          { id: 'chapters', label: '20 Comic Chapters', shortLabel: 'Chapters', icon: BookOpen, badge: '20 Ch', highlight: true },
          { id: 'studio', label: '3D Matrix & Vector Studio', shortLabel: '3D Studio', icon: Sliders, badge: 'Interactive', highlight: true },
          { id: 'mastery', label: 'Mastery Tracker Matrix', shortLabel: 'Mastery', icon: Activity, badge: 'Page 90' },
        ],
      },
      {
        label: 'Practice & Problem Sets',
        items: [
          { id: 'mcqs', label: '60 Timed MCQs Arena', shortLabel: '60 MCQs', icon: CheckSquare, badge: '60 Qs', highlight: true },
          { id: 'braingym', label: '20 Brain-Gym Proofs', shortLabel: 'Brain-Gym', icon: Brain, badge: '20 Proofs' },
          { id: 'problems80', label: '80 Classic Problems', shortLabel: '80 Probs', icon: Target, badge: 'Graded' },
          { id: 'myths', label: 'Math Myth Busters', shortLabel: 'Myths', icon: Zap },
          { id: 'glossary', label: 'Linear Algebra Glossary', shortLabel: 'Glossary', icon: FileSpreadsheet },
        ],
      },
    ],
  },

  calculus: {
    id: 'calculus',
    selectorLabel: 'Calculus 1 (Prof. Leonard)',
    selectorBadge: '32 Lectures',
    brandTitle: 'Calculus 1 Masterclass',
    brandShortTitle: 'Calculus 1',
    brandBadge: 'MATH 101',
    subtitle: 'Limits, Derivatives, MVT, Integrals, U-Sub & Riemann Simulator',
    emoji: '∫',
    icon: Sigma,
    colorClass: 'text-violet-400',
    bgClass: 'bg-violet-400/10',
    accentPrimary: '#8B5CF6',
    accentSecondary: '#F472B6',
    defaultTab: 'practice',
    navGroups: [
      {
        label: 'Calculus 1 Workspace',
        items: [
          { id: 'practice', label: 'Practice Arena (E / M / H / X)', shortLabel: 'Practice', icon: Target, badge: 'All Levels', highlight: true },
          { id: 'lectures', label: '32 Video Lectures (Prof. Leonard)', shortLabel: '32 Lectures', icon: Video, badge: 'Full Course', highlight: true },
          { id: 'visualizer', label: 'Riemann Sum & Tangent Sim', shortLabel: 'Simulator', icon: Sliders, badge: 'Live Graph', highlight: true },
          { id: 'formulas', label: 'Calculus Formula Reference', shortLabel: 'Formulas', icon: FileSpreadsheet, badge: 'Cheatsheet' },
        ],
      },
    ],
  },

  'web-dev': {
    id: 'web-dev',
    selectorLabel: 'Full-Stack Web Dev',
    selectorBadge: '5 Books',
    brandTitle: 'Web Dev Comic Classics',
    brandShortTitle: 'Web Dev Universe',
    brandBadge: '5 Books',
    subtitle: 'HTML • CSS • Tailwind • React • TypeScript • 100 Classic Problems',
    emoji: '🌐',
    icon: Globe,
    colorClass: 'text-sky-400',
    bgClass: 'bg-sky-400/10',
    accentPrimary: '#0EA5E9',
    accentSecondary: '#38BDF8',
    defaultTab: 'chapters',
    navGroups: [
      {
        label: 'Frontend & Full-Stack Books',
        items: [
          { id: 'chapters', label: '5 Comic Storybooks', shortLabel: 'Books', icon: BookOpen, badge: '5 Tracks', highlight: true },
          { id: 'sandbox', label: 'Live Browser Sandbox', shortLabel: 'Sandbox', icon: Code2, badge: 'DOM Preview', highlight: true },
          { id: 'problems', label: '100 Classic Problems', shortLabel: '100 Probs', icon: Target, badge: 'Graded' },
          { id: 'boss', label: 'Web Architect Boss', shortLabel: 'Boss', icon: Swords, badge: 'Challenge' },
          { id: 'dictionary', label: 'Web Dev Dictionary', shortLabel: 'Dictionary', icon: FileSpreadsheet },
        ],
      },
    ],
  },

  'python-dsa': {
    id: 'python-dsa',
    selectorLabel: 'Python + DSA Adventures',
    selectorBadge: 'PyWasm',
    brandTitle: 'Python + DSA Studio',
    brandShortTitle: 'Python + DSA',
    brandBadge: '8 Worlds',
    subtitle: '15 Chapters • 80 Brainstormers • PyWasm Sandbox • Big-O Race',
    emoji: '🐍',
    icon: BookOpen,
    colorClass: 'text-amber-300',
    bgClass: 'bg-amber-400/10',
    accentPrimary: '#F59E0B',
    accentSecondary: '#38BDF8',
    defaultTab: 'chapters',
    navGroups: [
      {
        label: 'Adventure & Practice',
        items: [
          { id: 'chapters', label: '15 Story Chapters (8 Worlds)', shortLabel: 'Chapters', icon: BookOpen, badge: '8 Worlds', highlight: true },
          { id: 'brainstormers', label: '80 Brainstormer Quests', shortLabel: '80 Quests', icon: Brain, badge: '80 Qs', highlight: true },
          { id: 'playground', label: 'PyWasm Sandbox Playground', shortLabel: 'Playground', icon: Code2, badge: 'Live Python', highlight: true },
        ],
      },
      {
        label: 'Arcade & Challenges',
        items: [
          { id: 'race', label: 'Big-O Time Race Track', shortLabel: 'Big-O Race', icon: Gauge, badge: 'Compare' },
          { id: 'blitz', label: '60s Speed Blitz Arena', shortLabel: 'Speed Blitz', icon: Zap, badge: '60s' },
          { id: 'mythsmasher', label: 'Myth Smasher Arcade', shortLabel: 'Myths', icon: Flame },
          { id: 'boss', label: 'Final Buggy Boss Battle', shortLabel: 'Boss', icon: Swords, badge: 'Final' },
        ],
      },
      {
        label: 'Arsenal & Rewards',
        items: [
          { id: 'shop', label: 'Power Card Shop', shortLabel: 'Card Shop', icon: ShoppingBag },
          { id: 'cheatsheets', label: 'Python DSA Cheatsheets', shortLabel: 'Cheats', icon: FileSpreadsheet },
          { id: 'glossary', label: 'Algorithm Glossary', shortLabel: 'Glossary', icon: Layers },
          { id: 'certificate', label: 'Vol. 1 Completion Cert', shortLabel: 'Certificate', icon: Award },
        ],
      },
    ],
  },

  roadmap: {
    id: 'roadmap',
    selectorLabel: '40-Week Master Roadmap',
    selectorBadge: 'AI & CS',
    brandTitle: '40-Week Master Roadmap',
    brandShortTitle: 'Master Roadmap',
    brandBadge: '10 Phases',
    subtitle: 'Full-Stack, Systems, Maths to AI RAG • 6 Ladder Projects • Career',
    emoji: '🗺️',
    icon: Compass,
    colorClass: 'text-emerald-300',
    bgClass: 'bg-emerald-400/10',
    accentPrimary: '#10B981',
    accentSecondary: '#F59E0B',
    defaultTab: 'phases',
    navGroups: [
      {
        label: 'Mastery Roadmap Tracks',
        items: [
          { id: 'phases', label: '10 Learning Phases (40 Wks)', shortLabel: '10 Phases', icon: Map, badge: '40 Weeks', highlight: true },
          { id: 'ladder', label: '6 Production Ladder Projects', shortLabel: 'Projects', icon: Layers, badge: '6 Builds', highlight: true },
          { id: 'rhythm', label: 'Weekly 20h Study Rhythm', shortLabel: 'Rhythm', icon: Calendar, badge: 'Schedule' },
          { id: 'skillmaps', label: 'Skill & Tech Dependency Maps', shortLabel: 'Skill Maps', icon: GitBranch, badge: 'Graph' },
          { id: 'career', label: 'Career Command & Readiness', shortLabel: 'Career', icon: Briefcase, badge: 'Checklist', highlight: true },
        ],
      },
    ],
  },

  'discrete-math': {
    id: 'discrete-math',
    selectorLabel: 'Discrete Mathematics',
    selectorBadge: '16 Lectures',
    brandTitle: 'Discrete Mathematics',
    brandShortTitle: 'Discrete Math',
    brandBadge: 'CS 203',
    subtitle: 'Logic, Induction, Posets, Recurrences, Graphs, Group Theory & Bayes',
    emoji: '🔢',
    icon: Calculator,
    colorClass: 'text-cyan-400',
    bgClass: 'bg-cyan-400/10',
    accentPrimary: '#06B6D4',
    accentSecondary: '#38BDF8',
    defaultTab: 'lectures',
    navGroups: [
      {
        label: 'Discrete Math Workspace',
        items: [
          { id: 'lectures', label: '16 Video Lectures & Notes', shortLabel: 'Lectures', icon: Video, badge: '16 Ls', highlight: true },
          { id: 'quizzes', label: 'Graded Quiz Arena', shortLabel: 'Quizzes', icon: Brain, badge: 'E / M / H / X', highlight: true },
          { id: 'coding', label: 'Math & Graph Coding Labs', shortLabel: 'Coding Labs', icon: Code2, badge: 'Live Python', highlight: true },
          { id: 'blueprint', label: 'Syllabus & Mastery Matrix', shortLabel: 'Blueprint', icon: Layers, badge: '16 Topics' },
        ],
      },
    ],
  },

  dba: {
    id: 'dba',
    selectorLabel: 'DBA & PostgreSQL Internals',
    selectorBadge: '14 Lectures',
    brandTitle: 'Database Administration (DBA)',
    brandShortTitle: 'DBA Internals',
    brandBadge: 'CS 310',
    subtitle: 'B-Tree & GIN Indexes, EXPLAIN ANALYZE, MVCC, VACUUM, WAL, PITR & HA',
    emoji: '🛡️',
    icon: Server,
    colorClass: 'text-emerald-400',
    bgClass: 'bg-emerald-400/10',
    accentPrimary: '#10B981',
    accentSecondary: '#34D399',
    defaultTab: 'lectures',
    navGroups: [
      {
        label: 'DBA Engineering Workspace',
        items: [
          { id: 'lectures', label: '14 DBA Video Lectures', shortLabel: 'Lectures', icon: Video, badge: '14 Ls', highlight: true },
          { id: 'quizzes', label: 'Production DBA Quizzes', shortLabel: 'Quizzes', icon: Brain, badge: 'E / M / H / X', highlight: true },
          { id: 'coding', label: 'DBA Simulation Coding Labs', shortLabel: 'Coding Labs', icon: Terminal, badge: 'SQL & Py', highlight: true },
          { id: 'blueprint', label: 'Operations Runbook & Mastery', shortLabel: 'Runbook', icon: Layers, badge: '14 Topics' },
        ],
      },
    ],
  },

  'system-design': {
    id: 'system-design',
    selectorLabel: 'System Design (HLD)',
    selectorBadge: '16 Lectures',
    brandTitle: 'System Design & Distributed HLD',
    brandShortTitle: 'System Design',
    brandBadge: 'CS 401',
    subtitle: 'Consistent Hashing, Sharding, Kafka, Raft & 6 FAANG Case Studies',
    emoji: '🏗️',
    icon: Network,
    colorClass: 'text-pink-400',
    bgClass: 'bg-pink-400/10',
    accentPrimary: '#EC4899',
    accentSecondary: '#F59E0B',
    defaultTab: 'lectures',
    navGroups: [
      {
        label: 'Distributed Architecture Hub',
        items: [
          { id: 'lectures', label: '16 HLD & Case Study Lectures', shortLabel: 'Lectures', icon: Video, badge: '16 Ls', highlight: true },
          { id: 'quizzes', label: 'Architecture Decision Quizzes', shortLabel: 'Quizzes', icon: Brain, badge: 'E / M / H / X', highlight: true },
          { id: 'coding', label: 'Distributed Systems Coding Labs', shortLabel: 'Coding Labs', icon: Code2, badge: 'Ring / Limiter', highlight: true },
          { id: 'blueprint', label: 'HLD Patterns & Case Matrix', shortLabel: 'Blueprint', icon: Layers, badge: '16 Topics' },
        ],
      },
    ],
  },

  'ml-ai': {
    id: 'ml-ai',
    selectorLabel: 'AI, Machine Learning & LLMs',
    selectorBadge: '16 Lectures',
    brandTitle: 'AI, Machine Learning & LLMs',
    brandShortTitle: 'AI & ML Lab',
    brandBadge: 'CS 501',
    subtitle: 'Regression, XGBoost, Backprop, CNNs, Transformers, LLMs & RAG',
    emoji: '🤖',
    icon: Bot,
    colorClass: 'text-fuchsia-400',
    bgClass: 'bg-fuchsia-400/10',
    accentPrimary: '#D946EF',
    accentSecondary: '#38BDF8',
    defaultTab: 'lectures',
    navGroups: [
      {
        label: 'AI & Deep Learning Lab',
        items: [
          { id: 'lectures', label: '16 ML & LLM Video Lectures', shortLabel: 'Lectures', icon: Video, badge: '16 Ls', highlight: true },
          { id: 'quizzes', label: 'ML & Transformer Quizzes', shortLabel: 'Quizzes', icon: Brain, badge: 'E / M / H / X', highlight: true },
          { id: 'coding', label: 'AI Kernel Coding Labs', shortLabel: 'Coding Labs', icon: Cpu, badge: 'GD / RAG / Attn', highlight: true },
          { id: 'blueprint', label: 'ML Curriculum & Skill Map', shortLabel: 'Blueprint', icon: Layers, badge: '16 Topics' },
        ],
      },
    ],
  },

  'crypto-blockchain': {
    id: 'crypto-blockchain',
    selectorLabel: 'Cryptography & Blockchain',
    selectorBadge: '14 Lectures',
    brandTitle: 'Cryptography & Blockchain Lab',
    brandShortTitle: 'Crypto & Web3',
    brandBadge: 'CS 512',
    subtitle: 'SHA-256, Merkle Trees, AES-GCM, RSA, ECC, EVM, Solidity & ZKPs',
    emoji: '⛓️',
    icon: Shield,
    colorClass: 'text-amber-400',
    bgClass: 'bg-amber-400/10',
    accentPrimary: '#F59E0B',
    accentSecondary: '#A855F7',
    defaultTab: 'lectures',
    navGroups: [
      {
        label: 'Crypto & Blockchain Workspace',
        items: [
          { id: 'lectures', label: '14 Crypto & Web3 Lectures', shortLabel: 'Lectures', icon: Video, badge: '14 Ls', highlight: true },
          { id: 'quizzes', label: 'Security & Consensus Quizzes', shortLabel: 'Quizzes', icon: Brain, badge: 'E / M / H / X', highlight: true },
          { id: 'coding', label: 'Cryptography & AMM Coding Labs', shortLabel: 'Coding Labs', icon: Link2, badge: 'Merkle / PoW', highlight: true },
          { id: 'blueprint', label: 'Protocol Stack & Mastery', shortLabel: 'Blueprint', icon: Layers, badge: '14 Topics' },
        ],
      },
    ],
  },

  'agent-os': {
    id: 'agent-os',
    selectorLabel: '100-Agent Productivity OS',
    selectorBadge: '20 Pods · 100 Agents',
    brandTitle: 'Autonomous 100-Agent Productivity OS',
    brandShortTitle: 'Agent OS (100)',
    brandBadge: 'AI SYS OS',
    subtitle: '20 Domain Pods × 5 Agents · Hybrid Compute · Meet Opus Voice · HITL Guard',
    emoji: '🤖',
    icon: Bot,
    colorClass: 'text-cyan-400',
    bgClass: 'bg-cyan-400/10',
    accentPrimary: '#06B6D4',
    accentSecondary: '#10B981',
    defaultTab: 'overview',
    navGroups: [
      {
        label: 'Multi-Agent OS Control Plane',
        items: [
          { id: 'overview', label: 'Command Topology & Live Telemetry', shortLabel: 'Topology', icon: Activity, badge: 'Tier 1–5', highlight: true },
          { id: 'pods', label: '20 Domain Pods (100 Agents)', shortLabel: '20 Pods', icon: Network, badge: 'Fan-Out', highlight: true },
          { id: 'voice', label: 'Google Meet Voice & Schedule', shortLabel: 'Voice Meet', icon: Sparkles, badge: '<300ms', highlight: true },
          { id: 'events', label: 'Event Bus, Conflicts & HITL', shortLabel: 'Events/HITL', icon: Zap, badge: '7 Events', highlight: true },
          { id: 'blueprints', label: 'Notion Schemas, Cost & Roadmap', shortLabel: 'Blueprints', icon: Layers, badge: '14 Specs' },
        ],
      },
    ],
  },
};

export const ALL_SAGA_LIST: SagaConfig[] = [
  SAGA_CONFIGS.dsa,
  SAGA_CONFIGS['discrete-math'],
  SAGA_CONFIGS.dba,
  SAGA_CONFIGS['system-design'],
  SAGA_CONFIGS['ml-ai'],
  SAGA_CONFIGS['crypto-blockchain'],
  SAGA_CONFIGS.sql,
  SAGA_CONFIGS.prisma,
  SAGA_CONFIGS['linear-algebra'],
  SAGA_CONFIGS.calculus,
  SAGA_CONFIGS['web-dev'],
  SAGA_CONFIGS['python-dsa'],
  SAGA_CONFIGS.roadmap,
  SAGA_CONFIGS['agent-os'],
];

export function getSagaQuickTabs(saga: ActiveSaga): SagaNavItem[] {
  const config = SAGA_CONFIGS[saga];
  if (!config) return [];
  if (saga === 'dsa') {
    return [
      { id: 'home', label: 'Home', shortLabel: 'Home', icon: LayoutDashboard },
      { id: 'problems', label: 'Problems', shortLabel: 'Problems', icon: BookOpen },
      { id: 'strivers-sheet', label: 'A2Z Sheet', shortLabel: 'A2Z Sheet', icon: Target },
      { id: 'quest', label: 'Sagas', shortLabel: 'Sagas', icon: Sparkles },
      { id: 'lecture-studio', label: 'Studio', shortLabel: 'Studio', icon: Video },
      { id: 'duel', label: 'Duel', shortLabel: 'Duel', icon: Swords },
      { id: 'interview', label: 'Interview', shortLabel: 'Interview', icon: Briefcase },
      { id: 'leaderboard', label: 'Leaderboard', shortLabel: 'Leaderboard', icon: Trophy },
    ];
  }
  return config.navGroups.flatMap((g) => g.items).slice(0, 8);
}
