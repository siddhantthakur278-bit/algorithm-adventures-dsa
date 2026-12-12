import React, { useState, useEffect, Suspense } from 'react';
import { CourseProvider, useCourse } from './context/CourseContext';
import { Navbar } from './components/navbar/Navbar';
import { VerticalSidebar } from './components/navbar/VerticalSidebar';
import { TopHeaderBar } from './components/navbar/TopHeaderBar';
import { TimeTravelWidget } from './components/common/TimeTravelWidget';
import { RealTimeStatusBar } from './components/common/RealTimeStatusBar';
import { MasterClockHud } from './components/common/MasterClockHud';
import { CommandPaletteModal } from './components/common/CommandPaletteModal';
import { applyTheme, getStoredTheme } from './utils/themeEngine';
import { DailyQuestHub } from './components/daily/DailyQuestHub';
import { AiMentorDrawer } from './components/mentor/AiMentorDrawer';
import { BroadcastBanner } from './components/common/BroadcastBanner';
import { ActionBurst } from './components/common/ActionBurst';

// Lazy Loaded Sagas & Modules for Performance Optimization & Code Splitting
const SqlHub = React.lazy(() => import('./components/sql/SqlHub').then((m) => ({ default: m.SqlHub })));
const PrismaHub = React.lazy(() => import('./components/prisma/PrismaHub').then((m) => ({ default: m.PrismaHub })));
const LinearAlgebraHub = React.lazy(() => import('./components/linear/LinearAlgebraHub').then((m) => ({ default: m.LinearAlgebraHub })));
const WebDevHub = React.lazy(() => import('./components/webdev/WebDevHub').then((m) => ({ default: m.WebDevHub })));
const PythonDsaHub = React.lazy(() => import('./components/pythondsa/PythonDsaHub').then((m) => ({ default: m.PythonDsaHub })));
const MasterRoadmapHub = React.lazy(() => import('./components/roadmap/MasterRoadmapHub').then((m) => ({ default: m.MasterRoadmapHub })));

const StandardSyllabusHub = React.lazy(() => import('./components/syllabus/StandardSyllabusHub').then((m) => ({ default: m.StandardSyllabusHub })));
const LiveDeveloperProfile = React.lazy(() => import('./components/profile/LiveDeveloperProfile').then((m) => ({ default: m.LiveDeveloperProfile })));
const DsaSkillTree = React.lazy(() => import('./components/skilltree/DsaSkillTree').then((m) => ({ default: m.DsaSkillTree })));
const TheoryViewer = React.lazy(() => import('./components/theory/TheoryViewer').then((m) => ({ default: m.TheoryViewer })));
const AlgorithmVisualizer = React.lazy(() => import('./components/visualizer/AlgorithmVisualizer').then((m) => ({ default: m.AlgorithmVisualizer })));
const AlgorithmBenchmarkStudio = React.lazy(() => import('./components/benchmark/AlgorithmBenchmarkStudio').then((m) => ({ default: m.AlgorithmBenchmarkStudio })));
const HighTechLabHub = React.lazy(() => import('./components/hightech/HighTechLabHub').then((m) => ({ default: m.HighTechLabHub })));
const BugHuntArena = React.lazy(() => import('./components/bughunt/BugHuntArena').then((m) => ({ default: m.BugHuntArena })));
const VSCodeEditor = React.lazy(() => import('./components/editor/VSCodeEditor').then((m) => ({ default: m.VSCodeEditor })));
const LectureStudioHub = React.lazy(() => import('./components/studio/LectureStudioHub').then((m) => ({ default: m.LectureStudioHub })));
const SpeedBlitzArena = React.lazy(() => import('./components/blitz/SpeedBlitzArena').then((m) => ({ default: m.SpeedBlitzArena })));
const CodeDuelArena = React.lazy(() => import('./components/duel/CodeDuelArena').then((m) => ({ default: m.CodeDuelArena })));
const TechnicalInterviewRoom = React.lazy(() => import('./components/interview/TechnicalInterviewRoom').then((m) => ({ default: m.TechnicalInterviewRoom })));
const LootAndInventory = React.lazy(() => import('./components/inventory/LootAndInventory').then((m) => ({ default: m.LootAndInventory })));
const PowerCardDeck = React.lazy(() => import('./components/flashcards/PowerCardDeck').then((m) => ({ default: m.PowerCardDeck })));
const CodeforcesHub = React.lazy(() => import('./components/codeforces/CodeforcesHub').then((m) => ({ default: m.CodeforcesHub })));
const BossBattleModal = React.lazy(() => import('./components/boss/BossBattleModal').then((m) => ({ default: m.BossBattleModal })));
const MegaCheatSheets = React.lazy(() => import('./components/cheatsheet/MegaCheatSheets').then((m) => ({ default: m.MegaCheatSheets })));
const ProblemLibraryHub = React.lazy(() => import('./components/problems/ProblemLibraryHub').then((m) => ({ default: m.ProblemLibraryHub })));
const StriversA2ZSheetHub = React.lazy(() => import('./components/strivers/StriversA2ZSheetHub').then((m) => ({ default: m.StriversA2ZSheetHub })));
const CalculusHub = React.lazy(() => import('./components/calculus/CalculusHub').then((m) => ({ default: m.CalculusHub })));
const SubjectMasterclassHub = React.lazy(() => import('./components/subjects/SubjectMasterclassHub').then((m) => ({ default: m.SubjectMasterclassHub })));
const AgentOSHub = React.lazy(() => import('./components/agentos/AgentOSHub').then((m) => ({ default: m.AgentOSHub })));
const HomepageDashboard = React.lazy(() => import('./components/home/HomepageDashboard').then((m) => ({ default: m.HomepageDashboard })));
const GlobalLeaderboardHub = React.lazy(() => import('./components/leaderboard/GlobalLeaderboardHub').then((m) => ({ default: m.GlobalLeaderboardHub })));
const CommunityChatHub = React.lazy(() => import('./components/chat/CommunityChatHub').then((m) => ({ default: m.CommunityChatHub })));
import { isProfileSetupComplete } from './utils/universalLeaderboardService';
import { GlobalOnboardingModal } from './components/common/GlobalOnboardingModal';
import { ResetJourneyModal } from './components/common/ResetJourneyModal';
import { PaymentSandboxModal } from './components/payments/PaymentSandboxModal';

const ComicSuspenseLoader: React.FC<{ label?: string }> = ({ label = 'Loading Adventure...' }) => (
  <div className="flex flex-col items-center justify-center py-20 px-4 text-center space-y-3 animate-fadeIn">
    <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 font-black flex items-center justify-center text-xl border-2 border-black shadow-comic-sm animate-bounce">
      ⚡
    </div>
    <div className="font-bangers text-lg text-white tracking-wide flex items-center gap-2">
      <span>{label}</span>
      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
    </div>
    <p className="text-[11px] font-mono text-slate-400">
      Optimized WebAssembly &amp; Code Chunks
    </p>
  </div>
);
import {
  ByteAvatar,
  ProfessorAvatar,
  BugsyAvatar,
  ProfTupleAvatar,
  SamAvatar,
  NullyAvatar,
  PriAvatar,
  NovaAvatar,
  BugAvatar,
  ProfPivotAvatar,
  VeeAvatar,
  GaussBotAvatar,
  SidAvatar,
  ProfessorPyAvatar,
  BuggyAvatar,
} from './components/characters/Characters';
import { GithubIcon } from './components/common/Icons';

const MainContent: React.FC = () => {
  const { activeTab, activeSaga } = useCourse();

  return (
    <Suspense fallback={<ComicSuspenseLoader label="Unpacking Adventure Module..." />}>
      {activeSaga === 'sql' && (
        <main className="flex-1 pb-16">
          <SqlHub />
        </main>
      )}

      {activeSaga === 'prisma' && (
        <main className="flex-1 pb-16">
          <PrismaHub />
        </main>
      )}

      {activeSaga === 'linear-algebra' && (
        <main className="flex-1 pb-16">
          <LinearAlgebraHub />
        </main>
      )}

      {activeSaga === 'calculus' && (
        <main className="flex-1 pb-16">
          <CalculusHub />
        </main>
      )}

      {activeSaga === 'web-dev' && (
        <main className="flex-1 pb-16">
          <WebDevHub />
        </main>
      )}

      {activeSaga === 'python-dsa' && (
        <main className="flex-1 pb-16">
          <PythonDsaHub />
        </main>
      )}

      {activeSaga === 'roadmap' && (
        <main className="flex-1 pb-16">
          <MasterRoadmapHub />
        </main>
      )}

      {(activeSaga === 'discrete-math' ||
        activeSaga === 'dba' ||
        activeSaga === 'system-design' ||
        activeSaga === 'ml-ai' ||
        activeSaga === 'crypto-blockchain') && (
        <main className="flex-1 pb-16">
          <SubjectMasterclassHub subjectId={activeSaga} />
        </main>
      )}

      {activeSaga === 'agent-os' && (
        <main className="flex-1 pb-16">
          <AgentOSHub />
        </main>
      )}

      {activeSaga === 'dsa' && (
        <main className="flex-1 pb-16">
          {activeTab === 'home' && <HomepageDashboard />}
          {activeTab === 'quest' && <DailyQuestHub />}
          {activeTab === 'leaderboard' && <GlobalLeaderboardHub />}
          {activeTab === 'chat' && <CommunityChatHub />}
          {activeTab === 'syllabus' && <StandardSyllabusHub />}
          {activeTab === 'profile' && <LiveDeveloperProfile />}
          {activeTab === 'skilltree' && <DsaSkillTree />}
          {activeTab === 'theory' && <TheoryViewer />}
          {activeTab === 'visualizer' && <AlgorithmVisualizer />}
          {activeTab === 'benchmark' && <AlgorithmBenchmarkStudio />}
          {activeTab === 'hightech' && <HighTechLabHub />}
          {activeTab === 'bughunt' && <BugHuntArena />}
          {activeTab === 'ide' && <VSCodeEditor />}
          {activeTab === 'lecture-studio' && <LectureStudioHub />}
          {activeTab === 'blitz' && <SpeedBlitzArena />}
          {activeTab === 'duel' && <CodeDuelArena />}
          {activeTab === 'interview' && <TechnicalInterviewRoom />}
          {activeTab === 'inventory' && <LootAndInventory />}
          {activeTab === 'flashcards' && <PowerCardDeck />}
          {activeTab === 'codeforces' && <CodeforcesHub />}
          {activeTab === 'boss' && <BossBattleModal />}
          {activeTab === 'cheatsheet' && <MegaCheatSheets />}
          {activeTab === 'problems' && <ProblemLibraryHub />}
          {activeTab === 'strivers-sheet' && <StriversA2ZSheetHub />}
          {activeTab === 'calculus' && <CalculusHub />}
        </main>
      )}
    </Suspense>
  );
};

const FooterContent: React.FC = () => {
  const { activeSaga } = useCourse();

  return (
    <footer className="bg-[#060810] border-t border-slate-800/80 py-8 mt-auto text-xs text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {activeSaga === 'dsa' && (
          <>
            <div className="flex items-center gap-3">
              <ByteAvatar size="sm" mood="happy" />
              <div>
                <p className="font-extrabold text-sm text-white tracking-wide">
                  ALGORITHM ADVENTURES — ADVANCED DSA STUDIO
                </p>
                <p className="text-xs text-slate-400">
                  Master Data Structures &amp; Algorithms with Byte, Professor, and Bugsy.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                CPython 3.12 Wasm Engine &amp; React
              </span>
              <div className="flex items-center gap-2">
                <ProfessorAvatar size="sm" mood="wise" />
                <BugsyAvatar size="sm" mood="sneaky" />
              </div>
            </div>
          </>
        )}

        {activeSaga === 'sql' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfTupleAvatar size="sm" mood="wise" />
                <SamAvatar size="sm" mood="curious" />
                <NullyAvatar size="sm" mood="floating" />
              </div>
              <div>
                <p className="font-bangers text-base text-white tracking-wide">
                  SQL & DATA ENGINEERING — THE COMIC CLASSIC
                </p>
                <p className="text-xs text-slate-400">
                  Semester 3 Survival Guide • PostgreSQL Edition. Featuring Prof. Tuple, Sam, Nully & Bugsy!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs">
                80 Belts • 13 Comic Chapters • PostgreSQL 16
              </span>
              <BugsyAvatar size="sm" mood="sneaky" />
            </div>
          </>
        )}

        {activeSaga === 'prisma' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <PriAvatar size="sm" mood="teaching" />
                <NovaAvatar size="sm" mood="curious" />
                <BugAvatar size="sm" mood="sneaky" />
              </div>
              <div>
                <p className="font-bangers text-base text-white tracking-wide">
                  PRISMA ORM v7 — THE FULL COMIC BOOK
                </p>
                <p className="text-xs text-slate-400">
                  Node.js • Express • Prisma v7 • Featuring Pri, Nova, and Bug! 14 Quest Levels & Capstone
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs">
                Interactive Schema & Query Studio • 43 Flashcards • 16x16 Word Search
              </span>
              <div className="flex items-center gap-2">
                <PriAvatar size="sm" mood="teaching" />
                <BugAvatar size="sm" mood="sneaky" />
              </div>
            </div>
          </>
        )}

        {activeSaga === 'linear-algebra' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfPivotAvatar size="sm" mood="wise" />
                <VeeAvatar size="sm" mood="curious" />
                <GaussBotAvatar size="sm" mood="active" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#FBBF24] tracking-wide">
                  LINEAR ALGEBRA — THE COMIC ADVENTURE
                </p>
                <p className="text-xs text-slate-400">
                  From Systems of Equations to the Four Fundamental Subspaces • 20 Chapters • 80 Problems
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                Prof. Pivot • Vee • Gauss-bot • 60 MCQs & 20 Brain-Gym
              </span>
            </div>
          </>
        )}

        {activeSaga === 'calculus' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfessorAvatar size="sm" mood="wise" />
                <PriAvatar size="sm" mood="teaching" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#A78BFA] tracking-wide">
                  CALCULUS 1 — PROFESSOR LEONARD MASTERCLASS
                </p>
                <p className="text-xs text-slate-400">
                  Limits, Derivatives, MVT, Integrals, U-Sub, Volumes &amp; Arc Length • 32 Full Lectures • Easy, Medium, Hard &amp; Extreme Practice Arena
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                Interactive Riemann Sum &amp; Tangent Simulator
              </span>
            </div>
          </>
        )}

        {activeSaga === 'web-dev' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfTupleAvatar size="sm" mood="wise" />
                <SamAvatar size="sm" mood="curious" />
                <NullyAvatar size="sm" mood="floating" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#38BDF8] tracking-wide">
                  WEB DEV COMIC CLASSICS — 5 BOOKS
                </p>
                <p className="text-xs text-slate-400">
                  HTML • CSS • Tailwind • React • TypeScript • 100 Classic Problems & Live Sandboxes
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                Prof. Tuple • Sam • Nully • Bugsy
              </span>
              <BugsyAvatar size="sm" mood="sneaky" />
            </div>
          </>
        )}

        {activeSaga === 'python-dsa' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfessorPyAvatar size="sm" mood="wise" />
                <SidAvatar size="sm" mood="happy" />
                <BuggyAvatar size="sm" mood="sneaky" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#38BDF8] tracking-wide">
                  🐍 PYTHON + DSA — THE COMIC GUIDE (VOL. 1)
                </p>
                <p className="text-xs text-slate-400">
                  The Ultimate Study Adventure • 15 Chapters • 80 Brainstormers • Cheat Sheets • Boss Battle
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                Prof. Py • Sid • Buggy • 8 Worlds
              </span>
              <BuggyAvatar size="sm" mood="sneaky" />
            </div>
          </>
        )}

        {activeSaga === 'roadmap' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfessorAvatar size="sm" mood="wise" />
                <NovaAvatar size="sm" mood="happy" />
                <PriAvatar size="sm" mood="teaching" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#FBBF24] tracking-wide">
                  🗺️ 40-WEEK MASTER ROADMAP — FULL-STACK, CS &amp; AI
                </p>
                <p className="text-xs text-slate-400">
                  10 Phases • 6 Ladder Projects • 150+ Curated Clickable Links • 20h/Week Rhythm
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                Core Build Track • Daily DSA • Maths to AI • Career Command Center
              </span>
            </div>
          </>
        )}

        {activeSaga === 'discrete-math' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfessorAvatar size="sm" mood="wise" />
                <NovaAvatar size="sm" mood="happy" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#38BDF8] tracking-wide">
                  🔢 DISCRETE MATHEMATICS MASTERCLASS
                </p>
                <p className="text-xs text-slate-400">
                  16 Lectures • Logic, Sets, Relations, Graphs, Trees &amp; Number Theory • Interactive Quizzes &amp; Python/JS Labs
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                MATH 202 • MIT 6.042J • Neso • Abdul Bari
              </span>
            </div>
          </>
        )}

        {activeSaga === 'dba' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfessorAvatar size="sm" mood="teaching" />
                <BuggyAvatar size="sm" mood="sneaky" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#10B981] tracking-wide">
                  🛡️ DBA &amp; DATABASE INTERNALS STUDIO
                </p>
                <p className="text-xs text-slate-400">
                  14 Lectures • B-Trees, EXPLAIN ANALYZE, MVCC, WAL, PITR &amp; HA Failover • SQL/JS Query Sandbox
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                CS 310 • CMU 15-445 • Hussein Nasser
              </span>
            </div>
          </>
        )}

        {activeSaga === 'system-design' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <NovaAvatar size="sm" mood="determined" />
                <PriAvatar size="sm" mood="teaching" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#EC4899] tracking-wide">
                  🏗️ SYSTEM DESIGN &amp; DISTRIBUTED HLD
                </p>
                <p className="text-xs text-slate-400">
                  16 Lectures • Sharding, Consistent Hashing, Kafka, Raft &amp; Microservices • Architecture Drills &amp; Code Labs
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                CS 401 • Gaurav Sen • ByteByteGo • MIT 6.824
              </span>
            </div>
          </>
        )}

        {activeSaga === 'ml-ai' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfessorAvatar size="sm" mood="wise" />
                <NovaAvatar size="sm" mood="curious" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#F472B6] tracking-wide">
                  🤖 AI, MACHINE LEARNING &amp; TRANSFORMERS
                </p>
                <p className="text-xs text-slate-400">
                  16 Lectures • Backprop, Attention, GPT, LoRA &amp; RAG Pipelines • Interactive Quizzes &amp; Tensor Labs
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                CS 501 • Andrej Karpathy • 3B1B • StatQuest
              </span>
            </div>
          </>
        )}

        {activeSaga === 'crypto-blockchain' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <BuggyAvatar size="sm" mood="sneaky" />
                <ProfessorAvatar size="sm" mood="wise" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#F59E0B] tracking-wide">
                  ⛓️ CRYPTOGRAPHY &amp; BLOCKCHAIN ENGINEERING
                </p>
                <p className="text-xs text-slate-400">
                  14 Lectures • SHA-256, Merkle Trees, ECDSA, Solidity, DeFi &amp; ZK-SNARKs • Cryptography &amp; PoW Labs
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                CS 512 • Dan Boneh • Cyfrin Updraft • 3B1B
              </span>
            </div>
          </>
        )}

        {activeSaga === 'agent-os' && (
          <>
            <div className="flex items-center gap-3">
              <div className="flex items-center -space-x-2">
                <ProfessorAvatar size="sm" mood="wise" />
                <NovaAvatar size="sm" mood="determined" />
              </div>
              <div>
                <p className="font-bangers text-base text-[#06B6D4] tracking-wide">
                  🤖 100-AGENT HIERARCHICAL PRODUCTIVITY OS
                </p>
                <p className="text-xs text-slate-400">
                  20 Domain Pods × 5 Agents • Hybrid Tier A/B/C Routing • Meet Opus Audio &amp; HITL Queue
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-slate-400 text-xs font-mono">
                SHA-256 Delta Gate • Redis Circuit Breaker • Notion CRM
              </span>
            </div>
          </>
        )}
      </div>
    </footer>
  );
};

export const AppContent: React.FC = () => {
  const { layoutMode, isSidebarCollapsed, setIsSidebarCollapsed, activeTab } = useCourse();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(() => !isProfileSetupComplete());
  const [isResetJourneyModalOpen, setIsResetJourneyModalOpen] = useState(false);
  const [showMasterClock, setShowMasterClock] = useState(false);
  const [showPaymentSandbox, setShowPaymentSandbox] = useState(false);

  useEffect(() => {
    applyTheme(getStoredTheme());

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsSidebarCollapsed((prev) => !prev);
      }
    };

    const handleCustomOpen = () => {
      setIsCommandPaletteOpen(true);
    };

    const handleOpenResetJourney = () => {
      setIsResetJourneyModalOpen(true);
    };

    const handleToggleMasterClock = () => {
      setShowMasterClock((prev) => !prev);
    };

    const handleOpenPaymentSandbox = () => {
      setShowPaymentSandbox(true);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('open-command-palette', handleCustomOpen);
    window.addEventListener('open-reset-journey', handleOpenResetJourney);
    window.addEventListener('toggle-master-clock', handleToggleMasterClock);
    window.addEventListener('open-payment-sandbox', handleOpenPaymentSandbox);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('open-command-palette', handleCustomOpen);
      window.removeEventListener('open-reset-journey', handleOpenResetJourney);
      window.removeEventListener('toggle-master-clock', handleToggleMasterClock);
      window.removeEventListener('open-payment-sandbox', handleOpenPaymentSandbox);
    };
  }, [setIsSidebarCollapsed]);

  return (
    <div className="min-h-screen bg-[radial-gradient(120%_90%_at_15%_0%,#161036_0%,#090a16_55%,#05060d_100%)] text-[#f8fafc] flex flex-col font-sans selection:bg-[#F59E0B] selection:text-black relative overflow-x-hidden">
      {/* Ambient Glowing Orbs Background (from Glossy UI Specification) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="orb o1" />
        <div className="orb o2" />
        <div className="orb o3" />
      </div>

      {layoutMode === 'vertical-panel' ? (
        <>
          {/* Vertical Navigation Panel (Sidebar) */}
          <VerticalSidebar />

          {/* Main Frame offset by Vertical Sidebar on lg+ screens */}
          <div
            className={`flex-1 flex flex-col transition-all duration-300 relative z-10 ${
              isSidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-64'
            }`}
          >
            {/* Top Header Bar */}
            <TopHeaderBar />

            {/* Master Live Clock, Full Dates & Cohort Timeline Matrix (Toggleable or active in Quest) */}
            {(showMasterClock || activeTab === 'quest') && (
              <MasterClockHud />
            )}

            {/* Dynamic Tab Router */}
            <MainContent />

            {/* Real-Time Live Telemetry Bar */}
            <RealTimeStatusBar />

            {/* Dynamic Comic Footer */}
            <FooterContent />
          </div>
        </>
      ) : (
        <>
          {/* Classic Top Navigation Bar */}
          <Navbar />

          {/* Master Live Clock, Full Dates & Cohort Timeline Matrix */}
          {(showMasterClock || activeTab === 'quest') && (
            <MasterClockHud />
          )}

          {/* Dynamic Tab Router */}
          <MainContent />

          {/* Real-Time Live Telemetry Bar */}
          <RealTimeStatusBar />

          {/* Dynamic Comic Footer */}
          <FooterContent />
        </>
      )}

      {/* Floating AI Mentor Sanctuary Drawer (Ask Byte & Professor) */}
      <AiMentorDrawer />

      {/* Live In-App Broadcast Banner Toast */}
      <BroadcastBanner />

      {/* Comic Action Starburst Splash (POW! / ZAP! / BOOM!) */}
      <ActionBurst />

      {/* Universal Command Palette Modal (⌘K / Ctrl+K) */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />

      {/* First-Time Visitor Welcome & Universal Onboarding Modal */}
      <GlobalOnboardingModal
        isOpen={showWelcomeModal}
        onClose={() => setShowWelcomeModal(false)}
        isInitialWelcome={true}
      />

      {/* Reset Journey Modal (Start Fresh with 0 XP) */}
      <ResetJourneyModal
        isOpen={isResetJourneyModalOpen}
        onClose={() => setIsResetJourneyModalOpen(false)}
      />

      {/* 💳 Payment Sandbox Modal (Razorpay / PayPal / Stripe) — Global */}
      <PaymentSandboxModal
        isOpen={showPaymentSandbox}
        onClose={() => setShowPaymentSandbox(false)}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <CourseProvider>
      <AppContent />
    </CourseProvider>
  );
};

export default App;
