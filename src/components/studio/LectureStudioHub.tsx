import React, { useState, useEffect, useRef } from 'react';
import {
  Video,
  Play,
  Code2,
  Columns2,
  Rows,
  Sparkles,
  Terminal,
  CheckCircle2,
  Circle,
  Search,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ExternalLink,
  BookOpen,
  Bookmark,
  Bug,
  FileText,
  Sliders,
  RotateCcw,
  Maximize2,
  Minimize2,
  Download,
  Upload,
  Swords,
  Award,
  Zap,
} from 'lucide-react';
import { useCourse } from '../../context/CourseContext';
import { SupportedLanguage, generateStarterCode } from '../../utils/languageTemplates';
import {
  convertCppToPython,
  convertPythonToCpp,
  detectCodeLanguage,
} from '../../utils/codeConverter';
import {
  CODER_ARMY_MODULES,
  CODER_ARMY_LECTURES,
  CoderArmyLecture,
  CoderArmyModule,
} from '../../data/coderArmyData';
import {
  OTHER_ACADEMIC_SUBJECTS,
  AcademicSubject,
  SubjectLecture,
  getSubjectById,
} from '../../data/otherSubjectsData';
import { DebuggerSidePanel } from './DebuggerSidePanel';
import { ResilientVideoPlayer } from '../common/ResilientVideoPlayer';
import { sound } from '../../utils/soundEffects';

interface CuratedLecture {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  videoId: string;
  category: string;
  starterCode: string;
  starterLang: SupportedLanguage;
}

const CURATED_CS_LECTURES: CuratedLecture[] = [
  {
    id: 'abdul-bari-algorithms',
    title: 'Abdul Bari: Analysis of Algorithms & Asymptotic Notations',
    instructor: 'Abdul Bari',
    duration: '22:15',
    videoId: 'A03oI0znAoc',
    category: 'Algorithms',
    starterLang: 'cpp',
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

// O(N) Linear Time
int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}

int main() {
    vector<int> nums = {10, 20, 30, 40, 50};
    cout << "Linear search result: " << linearSearch(nums, 30) << endl;
    return 0;
}
`,
  },
  {
    id: 'mit-peak-finding',
    title: 'MIT 6.006: Introduction to Algorithms & Peak Finding',
    instructor: 'MIT OpenCourseWare',
    duration: '48:30',
    videoId: 'ZA-tUyM_y7s',
    category: 'Algorithms',
    starterLang: 'python',
    starterCode: `def find_1d_peak(arr):
    # Divide & Conquer 1D Peak Finding: O(log N)
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        left_neighbor = arr[mid - 1] if mid > 0 else float('-inf')
        right_neighbor = arr[mid + 1] if mid < len(arr) - 1 else float('-inf')
        if arr[mid] >= left_neighbor and arr[mid] >= right_neighbor:
            return (mid, arr[mid])
        elif left_neighbor > arr[mid]:
            high = mid - 1
        else:
            low = mid + 1
    return (-1, -1)

data = [1, 3, 20, 4, 1, 0]
idx, val = find_1d_peak(data)
print(f"Peak detected at index {idx} with value {val}")
`,
  },
  {
    id: 'neetcode-two-sum',
    title: 'NeetCode: Two Sum - Visual Hash Map Proof',
    instructor: 'NeetCode',
    duration: '11:42',
    videoId: 'KLlXCFG5TnA',
    category: 'Core DSA',
    starterLang: 'cpp',
    starterCode: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (seen.find(complement) != seen.end()) {
            return {seen[complement], i};
        }
        seen[nums[i]] = i;
    }
    return {};
}

int main() {
    vector<int> nums = {2, 7, 11, 15};
    int target = 9;
    vector<int> res = twoSum(nums, target);
    cout << "Indices: [" << res[0] << ", " << res[1] << "]" << endl;
    return 0;
}
`,
  },
];

const STORAGE_KEY_COMPLETED = 'ada_coder_army_completed_lectures';

export type StudioTrack =
  | 'coder-army'
  | 'dp-masterclass'
  | 'math-calculus'
  | 'os'
  | 'dbms'
  | 'dba'
  | 'cn'
  | 'system-design'
  | 'lld'
  | 'coa'
  | 'toc'
  | 'compiler'
  | 'discrete-math'
  | 'software-eng'
  | 'devops'
  | 'ml-ai'
  | 'crypto-blockchain'
  | 'auth-security'
  | 'curated'
  | 'custom';

export const LectureStudioHub: React.FC = () => {
  const { triggerBurst, addXP } = useCourse();

  // Track Selection: Core DSA, Academic Subjects, Curated, or Custom
  const [selectedTrack, setSelectedTrack] = useState<StudioTrack>(() => {
    const pending = (window as any).__adaPendingStudioTrack as StudioTrack | undefined;
    if (pending) {
      delete (window as any).__adaPendingStudioTrack;
      return pending;
    }
    return 'coder-army';
  });

  // Active Lecture Tracking per Subject
  const [activeSubjectLectureIds, setActiveSubjectLectureIds] = useState<Record<string, string>>({
    'dp-masterclass': 'dp-1',
    'math-calculus': 'calc-1',
    os: 'os-1',
    dbms: 'dbms-1',
    dba: 'dba-1',
    cn: 'cn-1',
    'system-design': 'sd-1',
    lld: 'lld-1',
    coa: 'coa-1',
    toc: 'toc-1',
    compiler: 'cd-1',
    'discrete-math': 'dm-1',
    'software-eng': 'se-1',
    devops: 'devops-1',
    'ml-ai': 'ml-1',
    'crypto-blockchain': 'cb-1',
    'auth-security': 'auth-1',
  });

  // Listen for external deep-link track switches (from Command Palette / Dashboard)
  useEffect(() => {
    const handleSelectTrackEvent = (e: Event) => {
      const detail = (e as CustomEvent)?.detail;
      if (detail?.track) {
        delete (window as any).__adaPendingStudioTrack;
        handleSelectTrack(detail.track as StudioTrack);
      }
    };
    window.addEventListener('select-studio-track', handleSelectTrackEvent);
    return () => window.removeEventListener('select-studio-track', handleSelectTrackEvent);
  }, []);

  // Coder Army Active Lecture
  const [selectedModuleId, setSelectedModuleId] = useState<string>('all');
  const [activeLectureId, setActiveLectureId] = useState<string>(CODER_ARMY_LECTURES[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Curated Lecture Active
  const [activeCuratedId, setActiveCuratedId] = useState<string>(CURATED_CS_LECTURES[0].id);

  // Custom Video URL
  const [customVideoUrl, setCustomVideoUrl] = useState<string>('');
  const [loadedCustomId, setLoadedCustomId] = useState<string>('KLlXCFG5TnA');
  const [embedMode, setEmbedMode] = useState<'single' | 'playlist'>('single');

  // Studio Layout Modes
  const [layoutMode, setLayoutMode] = useState<'horizontal' | 'vertical'>('horizontal');
  const [splitRatio, setSplitRatio] = useState<'balanced' | 'video-large' | 'code-large'>('balanced');
  const [isSyllabusDrawerOpen, setIsSyllabusDrawerOpen] = useState<boolean>(true);
  const [isTheatreMode, setIsTheatreMode] = useState<boolean>(false);

  // Editor / Interpreter / Debugger State
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>(() => {
    const subj = OTHER_ACADEMIC_SUBJECTS.find((s) => s.id === selectedTrack);
    if (subj) {
      const codes = subj.lectures[0]?.starterCodes || {};
      if (codes.python) return 'python';
      if (codes.sql) return 'sql';
      if (codes.cpp) return 'cpp';
    }
    return 'cpp';
  });
  const [code, setCode] = useState<string>(() => {
    const subj = OTHER_ACADEMIC_SUBJECTS.find((s) => s.id === selectedTrack);
    if (subj) {
      const codes = subj.lectures[0]?.starterCodes || {};
      return codes.python || codes.sql || codes.cpp || '';
    }
    return CODER_ARMY_LECTURES[0].starterCodes.cpp || '';
  });

  // Completed Lectures Tracker
  const [completedLectures, setCompletedLectures] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COMPLETED);
      if (saved) return new Set(JSON.parse(saved));
    } catch {}
    return new Set<string>();
  });

  // Listen for journey-reset event to immediately reset completed lectures
  useEffect(() => {
    const handleJourneyReset = () => {
      setCompletedLectures(new Set<string>());
    };
    window.addEventListener('journey-reset', handleJourneyReset);
    return () => window.removeEventListener('journey-reset', handleJourneyReset);
  }, []);

  const activeLecture: CoderArmyLecture =
    CODER_ARMY_LECTURES.find((l) => l.id === activeLectureId) || CODER_ARMY_LECTURES[0];

  const activeCurated: CuratedLecture =
    CURATED_CS_LECTURES.find((c) => c.id === activeCuratedId) || CURATED_CS_LECTURES[0];

  // Active Academic Subject (OS, DBMS, CN, System Design, LLD, COA)
  const currentAcademicSubject: AcademicSubject | undefined = OTHER_ACADEMIC_SUBJECTS.find(
    (s) => s.id === selectedTrack
  );

  const currentSubjectLecture: SubjectLecture | null = currentAcademicSubject
    ? currentAcademicSubject.lectures.find(
        (l) => l.id === (activeSubjectLectureIds[selectedTrack] || currentAcademicSubject.lectures[0].id)
      ) || currentAcademicSubject.lectures[0]
    : null;

  // Sync starter code when active Coder Army lecture changes
  const handleSelectCoderArmyLecture = (lecture: CoderArmyLecture) => {
    sound.playPop();
    setActiveLectureId(lecture.id);
    const newCode =
      lecture.starterCodes[currentLanguage] ||
      lecture.starterCodes.cpp ||
      lecture.starterCodes.python ||
      '';
    setCode(newCode);
  };

  // Sync starter code when active Academic Subject lecture changes
  const handleSelectSubjectLecture = (lecture: SubjectLecture) => {
    sound.playPop();
    setActiveSubjectLectureIds((prev) => ({ ...prev, [lecture.subjectId]: lecture.id }));
    const newCode =
      lecture.starterCodes[currentLanguage] ||
      lecture.starterCodes.python ||
      lecture.starterCodes.cpp ||
      lecture.starterCodes.sql ||
      '';
    setCode(newCode);
  };

  // Switch Track (Subject)
  const handleSelectTrack = (track: StudioTrack) => {
    sound.playPop();
    setSelectedTrack(track);
    const subj = OTHER_ACADEMIC_SUBJECTS.find((s) => s.id === track);
    if (subj) {
      const activeLec =
        subj.lectures.find((l) => l.id === (activeSubjectLectureIds[track] || subj.lectures[0].id)) ||
        subj.lectures[0];
      const newCode =
        activeLec.starterCodes[currentLanguage] ||
        activeLec.starterCodes.python ||
        activeLec.starterCodes.cpp ||
        activeLec.starterCodes.sql ||
        '';
      setCode(newCode);
    } else if (track === 'coder-army') {
      const newCode =
        activeLecture.starterCodes[currentLanguage] ||
        activeLecture.starterCodes.cpp ||
        activeLecture.starterCodes.python ||
        '';
      setCode(newCode);
    } else if (track === 'curated') {
      setCode(activeCurated.starterCode);
    }
  };

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    sound.playPop();
    const prevLang = currentLanguage;
    setCurrentLanguage(newLang);
    if (currentAcademicSubject && currentSubjectLecture) {
      if (currentSubjectLecture.starterCodes[newLang]) {
        setCode(currentSubjectLecture.starterCodes[newLang]!);
      } else {
        const isCpp = prevLang === 'cpp' || detectCodeLanguage(code) === 'cpp';
        const isPython = prevLang === 'python' || detectCodeLanguage(code) === 'python';
        if (newLang === 'python' && isCpp) {
          setCode(convertCppToPython(code, currentSubjectLecture.title));
        } else if (newLang === 'cpp' && isPython) {
          setCode(convertPythonToCpp(code, currentSubjectLecture.title));
        } else {
          setCode(generateStarterCode(newLang, currentSubjectLecture.title, ''));
        }
      }
    } else if (selectedTrack === 'coder-army') {
      if (activeLecture.starterCodes[newLang]) {
        setCode(activeLecture.starterCodes[newLang]!);
      } else {
        const isCpp = prevLang === 'cpp' || detectCodeLanguage(code) === 'cpp';
        const isPython = prevLang === 'python' || detectCodeLanguage(code) === 'python';
        if (newLang === 'python' && isCpp) {
          setCode(convertCppToPython(code, activeLecture.title));
        } else if (newLang === 'cpp' && isPython) {
          setCode(convertPythonToCpp(code, activeLecture.title));
        } else {
          setCode(generateStarterCode(newLang, activeLecture.title, ''));
        }
      }
    }
  };

  // Toggle Lecture Completed Status
  const toggleLectureCompleted = (id: string) => {
    sound.playSuccess();
    setCompletedLectures((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  // Next / Previous Lecture Navigation
  const currentIndex = CODER_ARMY_LECTURES.findIndex((l) => l.id === activeLectureId);
  const currentSubjIndex = currentAcademicSubject
    ? currentAcademicSubject.lectures.findIndex((l) => l.id === currentSubjectLecture?.id)
    : -1;

  const handleNextLecture = () => {
    if (currentAcademicSubject) {
      if (currentSubjIndex < currentAcademicSubject.lectures.length - 1) {
        handleSelectSubjectLecture(currentAcademicSubject.lectures[currentSubjIndex + 1]);
      }
    } else if (currentIndex < CODER_ARMY_LECTURES.length - 1) {
      handleSelectCoderArmyLecture(CODER_ARMY_LECTURES[currentIndex + 1]);
    }
  };

  const handlePrevLecture = () => {
    if (currentAcademicSubject) {
      if (currentSubjIndex > 0) {
        handleSelectSubjectLecture(currentAcademicSubject.lectures[currentSubjIndex - 1]);
      }
    } else if (currentIndex > 0) {
      handleSelectCoderArmyLecture(CODER_ARMY_LECTURES[currentIndex - 1]);
    }
  };

  // Global Keyboard Shortcuts: [ and ] for Navigation, T for Theatre, \ for Syllabus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === '[') {
        handlePrevLecture();
      } else if (e.key === ']') {
        handleNextLecture();
      } else if (e.key === 't' || e.key === 'T') {
        setIsTheatreMode((prev) => !prev);
        sound.playPop();
      } else if (e.key === '\\') {
        setIsSyllabusDrawerOpen((prev) => !prev);
        sound.playPop();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, currentSubjIndex, currentAcademicSubject]);

  // Custom Video ID Extractor
  const handleLoadCustomVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customVideoUrl.trim()) return;
    sound.playPop();

    let id = customVideoUrl.trim();
    const match = id.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (match && match[1]) id = match[1];
    setLoadedCustomId(id);
  };

  // Filter lectures based on module and search query
  const filteredLectures = CODER_ARMY_LECTURES.filter((lec) => {
    const matchesModule = selectedModuleId === 'all' || lec.moduleId === selectedModuleId;
    const matchesSearch =
      searchQuery.trim() === '' ||
      lec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lec.topics.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesModule && matchesSearch;
  });

  // Active Video ID, Title, Duration, Notes, Playlist URL, and Counts
  const activeVideoId =
    currentAcademicSubject && currentSubjectLecture
      ? currentSubjectLecture.videoId
      : selectedTrack === 'coder-army'
      ? activeLecture.videoId
      : selectedTrack === 'curated'
      ? activeCurated.videoId
      : loadedCustomId;

  const activeTitle =
    currentAcademicSubject && currentSubjectLecture
      ? currentSubjectLecture.title
      : selectedTrack === 'coder-army'
      ? activeLecture.title
      : selectedTrack === 'curated'
      ? activeCurated.title
      : 'Custom Stream';

  const activeDuration =
    currentAcademicSubject && currentSubjectLecture
      ? currentSubjectLecture.duration
      : selectedTrack === 'coder-army'
      ? activeLecture.duration
      : selectedTrack === 'curated'
      ? activeCurated.duration
      : 'Live';

  const activeNotes =
    currentAcademicSubject && currentSubjectLecture
      ? currentSubjectLecture.detailedNotes
      : activeLecture.notes;

  const activePlaylistUrl =
    currentAcademicSubject
      ? currentAcademicSubject.playlistUrl
      : 'https://www.youtube.com/playlist?list=PLQEaRBV9gAFu4ovJ41PywklqI7IyXwr01';

  const activePlaylistId =
    currentAcademicSubject
      ? currentAcademicSubject.playlistId
      : 'PLQEaRBV9gAFu4ovJ41PywklqI7IyXwr01';

  // Split width classes
  const getVideoWidthClass = () => {
    if (isTheatreMode) return 'w-full';
    if (layoutMode === 'vertical') return 'w-full';
    switch (splitRatio) {
      case 'video-large':
        return 'w-full lg:w-[62%]';
      case 'code-large':
        return 'w-full lg:w-[38%]';
      case 'balanced':
      default:
        return 'w-full lg:w-1/2';
    }
  };

  const getCodeWidthClass = () => {
    if (isTheatreMode) return 'w-full';
    if (layoutMode === 'vertical') return 'w-full';
    switch (splitRatio) {
      case 'video-large':
        return 'w-full lg:w-[38%]';
      case 'code-large':
        return 'w-full lg:w-[62%]';
      case 'balanced':
      default:
        return 'w-full lg:w-1/2';
    }
  };

  const [subjectCategoryFilter, setSubjectCategoryFilter] = useState<'all' | 'dsa' | 'math' | 'systems' | 'design' | 'theory' | 'modern'>('all');

  const ALL_STUDIO_TRACKS: {
    id: StudioTrack;
    label: string;
    icon: string;
    badge: string;
    desc: string;
    category: 'dsa' | 'math' | 'systems' | 'design' | 'theory' | 'modern' | 'misc';
  }[] = [
    { id: 'coder-army', label: 'Coder Army (DSA)', icon: '⚔️', badge: '78 Ls', desc: 'Rohit Negi Complete DSA Curriculum with DP', category: 'dsa' },
    { id: 'dp-masterclass', label: 'Dynamic Programming (DP)', icon: '🧩', badge: 'Hot 🔥', desc: "Striver's Take U Forward 56-Video DP Masterclass", category: 'dsa' },
    { id: 'math-calculus', label: 'Calculus 1', icon: '📐', badge: 'Prof. Leonard (32 Ls)', desc: 'Limits, Derivatives, MVT, Integrals, U-Sub, Volumes & Arc Length', category: 'math' },
    { id: 'auth-security', label: 'Auth & JWT Security', icon: '🛡️', badge: 'OAuth 2.0 PKCE', desc: 'JWT Signing, OAuth 2.0 PKCE, Token Lifecycles & Security', category: 'systems' },
    { id: 'os', label: 'Operating Systems', icon: '💻', badge: 'Gate Smashers', desc: 'Processes, Memory, Paging, Semaphores', category: 'systems' },
    { id: 'dbms', label: 'DBMS & SQL', icon: '🗄️', badge: 'Gate Smashers', desc: 'ER, Normalization, ACID, 2PL, B+ Trees', category: 'systems' },
    { id: 'dba', label: 'DBA & Performance', icon: '🛡️', badge: '14 Ls • Quizzes & Labs', desc: 'Postgres Internals, EXPLAIN, MVCC, VACUUM, WAL, PITR & HA', category: 'systems' },
    { id: 'cn', label: 'Computer Networks', icon: '🌐', badge: 'Gate Smashers', desc: 'OSI 7-Layer, Subnetting, TCP Handshake, ARQ', category: 'systems' },
    { id: 'coa', label: 'Computer Architecture', icon: '⚡', badge: 'Gate Smashers', desc: 'Cache Mapping, Pipelining, Addressing Modes', category: 'systems' },
    { id: 'system-design', label: 'System Design HLD', icon: '🏗️', badge: '16 Ls • Quizzes & Labs', desc: 'Consistent Hashing, Sharding, Kafka, Raft & 6 Case Studies', category: 'design' },
    { id: 'lld', label: 'LLD & OOPs Design', icon: '🧩', badge: 'Concept && Coding', desc: 'SOLID Principles, Design Patterns, Machine Coding', category: 'design' },
    { id: 'software-eng', label: 'Software Engineering', icon: '📋', badge: 'Gate Smashers', desc: 'SDLC, Agile Scrum, White & Black Box Testing', category: 'design' },
    { id: 'toc', label: 'Theory of Computation', icon: '⚙️', badge: 'Gate Smashers', desc: 'DFA, NFA, CFG, PDA, Turing Machines', category: 'theory' },
    { id: 'compiler', label: 'Compiler Design', icon: '📜', badge: 'Gate Smashers', desc: 'Lexical, LL(1), LR(0), 3-Address Code', category: 'theory' },
    { id: 'discrete-math', label: 'Discrete Mathematics', icon: '🔢', badge: '16 Ls • Quizzes & Labs', desc: 'Logic, Induction, Posets, Recurrences, Graphs, Groups & Bayes', category: 'theory' },
    { id: 'devops', label: 'DevOps & Docker', icon: '🐳', badge: 'Kunal / Nana', desc: 'Containers, Dockerfile, Kubernetes Pods', category: 'modern' },
    { id: 'ml-ai', label: 'AI & Machine Learning', icon: '🤖', badge: '16 Ls • Quizzes & Labs', desc: 'Regression, Trees, XGBoost, CNNs, Transformers, LLMs & RAG', category: 'modern' },
    { id: 'crypto-blockchain', label: 'Crypto & Blockchain', icon: '⛓️', badge: '14 Ls • Quizzes & Labs', desc: 'SHA-256, Merkle Trees, AES-GCM, RSA, ECC, EVM, Solidity & ZKPs', category: 'systems' },
    { id: 'curated', label: 'Curated Masters', icon: '🎓', badge: 'MIT / Harvard', desc: 'Asymptotic Analysis, Peak Finding, Two Sum', category: 'misc' },
    { id: 'custom', label: 'Custom Video URL', icon: '🔗', badge: 'YouTube', desc: 'Embed any YouTube lecture or playlist', category: 'misc' },
  ];

  const visibleStudioTracks = ALL_STUDIO_TRACKS.filter((t) => {
    if (subjectCategoryFilter === 'all') return true;
    if (subjectCategoryFilter === 'dsa') return t.category === 'dsa';
    if (subjectCategoryFilter === 'math') return t.category === 'math';
    if (subjectCategoryFilter === 'systems') return t.category === 'systems';
    if (subjectCategoryFilter === 'design') return t.category === 'design';
    if (subjectCategoryFilter === 'theory') return t.category === 'theory';
    if (subjectCategoryFilter === 'modern') return t.category === 'modern';
    return true;
  });

  // Filter subject lectures
  const filteredSubjectLectures = (currentAcademicSubject?.lectures || []).filter((lec) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      lec.title.toLowerCase().includes(q) ||
      lec.topics.some((t) => t.toLowerCase().includes(q))
    );
  });

  const trackTotalLectures = currentAcademicSubject
    ? currentAcademicSubject.lectures.length
    : selectedTrack === 'coder-army'
    ? CODER_ARMY_LECTURES.length
    : CURATED_CS_LECTURES.length;
  const trackCompletedCount = currentAcademicSubject
    ? currentAcademicSubject.lectures.filter((l) => completedLectures.has(l.id)).length
    : selectedTrack === 'coder-army'
    ? CODER_ARMY_LECTURES.filter((l) => completedLectures.has(l.id)).length
    : 0;
  const trackProgressPct =
    trackTotalLectures > 0 ? Math.round((trackCompletedCount / trackTotalLectures) * 100) : 0;

  return (
    <div className="max-w-[1780px] mx-auto px-2 sm:px-4 pt-3 pb-6 space-y-4 font-sans select-none scroll-mt-20">
      {/* Studio Top Control Deck */}
      <div className="sys-panel rounded-3xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 relative overflow-hidden">
        <div className="sys-scanline" />
        {/* Left: Branding & Dynamic Subject Info */}
        <div className="flex items-center gap-3 relative z-10 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-slate-950 font-black flex items-center justify-center text-lg shadow-lg border border-amber-200/60 shrink-0">
            {currentAcademicSubject ? currentAcademicSubject.icon : selectedTrack === 'curated' ? '🎓' : selectedTrack === 'custom' ? '🔗' : '⚔️'}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-base sm:text-lg font-extrabold text-white tracking-tight flex items-center gap-2">
                <span className="truncate">
                  {currentAcademicSubject
                    ? `${currentAcademicSubject.title} Masterclass`
                    : selectedTrack === 'curated'
                    ? 'Curated Computer Science Masters'
                    : selectedTrack === 'custom'
                    ? 'Custom YouTube Studio Player'
                    : 'Coder Army DSA Masterclass Studio'}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                  {currentAcademicSubject ? currentAcademicSubject.code : selectedTrack === 'coder-army' ? 'Full Syllabus' : 'Active'}
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 truncate max-w-2xl">
              {currentAcademicSubject
                ? `${currentAcademicSubject.instructor} · Verified Video Lectures, Interactive Quizzes & Coding Labs`
                : selectedTrack === 'curated'
                ? 'Hand-picked university and industry lectures from MIT, Harvard, Abdul Bari & NeetCode'
                : selectedTrack === 'custom'
                ? 'Paste any YouTube URL or playlist ID to learn with side-by-side IDE, debugger and notes'
                : 'Rohit Negi Complete DSA Curriculum with Integrated Interpreter, Debugger & Terminal'}
            </p>
          </div>
        </div>

        {/* Center/Right Progress Pill + Layout Controls */}
        <div className="flex flex-wrap items-center gap-2.5 relative z-10">
          {/* Animated Track Completion Progress Bar */}
          <div className="hidden 2xl:flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10">
            <div className="sys-eq text-emerald-400" aria-hidden="true">
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
              <span className="eq-bar" />
            </div>
            <div className="w-28 space-y-1">
              <div className="flex justify-between text-[9px] font-mono text-slate-400 tabular-nums">
                <span>Track Progress</span>
                <span className="text-emerald-300 font-bold">{trackCompletedCount}/{trackTotalLectures}</span>
              </div>
              <div className="sys-bar-track !h-1.5">
                <div
                  className="sys-bar-fill bg-gradient-to-r from-cyan-400 to-emerald-400"
                  style={{ width: `${Math.max(6, trackProgressPct)}%` }}
                />
              </div>
            </div>
          </div>
          {/* Quick Jump: Dynamic Programming (DP) */}
          <button
            onClick={() => {
              sound.playPop();
              setSelectedTrack('dp-masterclass');
              setSelectedModuleId('mod-17');
              if (triggerBurst) {
                triggerBurst('🧩 DP Masterclass Activated!', "Opened Striver's Take U Forward DP curriculum & 16 patterns!", 'zap');
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-purple-500/20 hover:from-amber-500/30 hover:to-purple-500/30 text-amber-300 hover:text-white border border-amber-400/40 hover:border-amber-400/70 transition-all cursor-pointer text-xs font-bold shadow-sm"
            title="Jump directly to complete Dynamic Programming (DP) Masterclass"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-pulse" />
            <span className="whitespace-nowrap">⚡ Quick Jump: Dynamic Programming (DP)</span>
          </button>

          {/* Orientation Toggle */}
          <div className="flex items-center gap-1 p-1 bg-white/[0.04] rounded-xl border border-white/10 text-xs font-semibold">
            <button
              onClick={() => setLayoutMode('horizontal')}
              className={`p-1.5 rounded-lg transition cursor-pointer ${
                layoutMode === 'horizontal' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
              title="Horizontal Side-by-Side Split"
            >
              <Columns2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLayoutMode('vertical')}
              className={`p-1.5 rounded-lg transition cursor-pointer ${
                layoutMode === 'vertical' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
              title="Vertical Stacked Split"
            >
              <Rows className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Split Ratio Presets (for horizontal mode) */}
          {layoutMode === 'horizontal' && (
            <div className="hidden sm:flex items-center gap-1 p-1 bg-white/[0.04] rounded-xl border border-white/10 text-xs font-semibold">
              <button
                onClick={() => setSplitRatio('balanced')}
                className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                  splitRatio === 'balanced' ? 'bg-white/15 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
                title="50% Video / 50% Debugger"
              >
                50 / 50
              </button>
              <button
                onClick={() => setSplitRatio('video-large')}
                className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                  splitRatio === 'video-large' ? 'bg-white/15 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
                title="62% Video / 38% Debugger"
              >
                Video 60%
              </button>
              <button
                onClick={() => setSplitRatio('code-large')}
                className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                  splitRatio === 'code-large' ? 'bg-white/15 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
                title="38% Video / 62% Debugger"
              >
                Code 60%
              </button>
            </div>
          )}

          {/* Toggle Syllabus / Topic Drawer Button */}
          {(selectedTrack === 'coder-army' || !!currentAcademicSubject) && (
            <button
              onClick={() => setIsSyllabusDrawerOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition cursor-pointer text-xs font-bold ${
                isSyllabusDrawerOpen
                  ? 'bg-amber-400/20 text-amber-300 border-amber-400/50 shadow-sm'
                  : 'bg-white/[0.06] text-slate-200 border-white/15 hover:text-white hover:bg-white/[0.10]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>
                {currentAcademicSubject
                  ? `Topic Lectures (${currentAcademicSubject.lectures.length})`
                  : `Syllabus Browser (${CODER_ARMY_LECTURES.length})`}
              </span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isSyllabusDrawerOpen ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Universal Subject Categories Filter & Carousel */}
      <div className="sys-panel rounded-2xl p-2.5 space-y-2.5">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold px-2 hidden sm:inline">
            Tracks:
          </span>
          {[
            { id: 'all', label: 'All Tracks (20)' },
            { id: 'dsa', label: '⚔️ DSA & Dynamic Programming' },
            { id: 'math', label: '📐 Mathematics & Calculus 1' },
            { id: 'systems', label: '💻 Systems, DBA & Crypto (OS, DBMS, DBA, CN, Crypto, Auth)' },
            { id: 'design', label: '🏗️ System Design & LLD' },
            { id: 'theory', label: '⚙️ Theory of Computation & Compiler' },
            { id: 'modern', label: '🐳 DevOps & Machine Learning' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                sound.playPop();
                setSubjectCategoryFilter(cat.id as any);
              }}
              className={`px-3 py-1 rounded-xl whitespace-nowrap transition cursor-pointer text-xs font-semibold ${
                subjectCategoryFilter === cat.id
                  ? 'bg-amber-400 text-slate-950 font-bold shadow-sm'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Horizontal Subject Carousel */}
        <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pt-0.5 pb-1">
          {visibleStudioTracks.map((t) => {
            const isSelected = selectedTrack === t.id;
            return (
              <button
                key={t.id}
                onClick={() => handleSelectTrack(t.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl whitespace-nowrap transition cursor-pointer text-xs font-semibold shrink-0 ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-md'
                    : 'text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10'
                }`}
                title={t.desc}
              >
                <span>{t.icon}</span>
                <span>{t.label}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full border ${
                    isSelected
                      ? 'bg-slate-950/20 text-slate-950 border-slate-950/30'
                      : 'bg-white/[0.06] text-amber-300 border-white/10'
                  }`}
                >
                  {t.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subject-Specific Topic Lectures Drawer */}
      {currentAcademicSubject && isSyllabusDrawerOpen && (
        <div className="sys-panel rounded-3xl p-4 space-y-3.5 animate-in fade-in duration-150">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[11px] font-mono font-bold uppercase tracking-wider">
                {currentAcademicSubject.code} · {currentAcademicSubject.title}
              </span>
              <span className="text-xs font-mono text-slate-400">
                Instructor: <strong className="text-white">{currentAcademicSubject.instructor}</strong> · Total {currentAcademicSubject.lectures.length} Topic Lectures
              </span>
            </div>

            <div className="relative w-full md:w-80 shrink-0">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${currentAcademicSubject.title} topics...`}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 max-h-56 overflow-y-auto custom-scrollbar pr-1">
            {filteredSubjectLectures.map((lec) => {
              const isCurrent = currentSubjectLecture?.id === lec.id;
              const isCompleted = completedLectures.has(lec.id);

              return (
                <div
                  key={lec.id}
                  onClick={() => handleSelectSubjectLecture(lec)}
                  className={`p-2.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 text-left ${
                    isCurrent
                      ? 'bg-amber-400/15 border-amber-400/50 shadow-md scale-[1.01]'
                      : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold text-amber-300">
                          Topic #{lec.lectureNumber}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          ⏱️ {lec.duration}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white truncate max-w-[200px]">
                        {lec.title}
                      </h4>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLectureCompleted(lec.id);
                      }}
                      className="p-1 text-slate-400 hover:text-emerald-400 transition"
                      title={isCompleted ? 'Mark as Incomplete' : 'Mark as Completed'}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-600" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-400 flex-wrap">
                    <span className="px-1.5 py-0.2 rounded bg-white/[0.06] border border-white/10">
                      {lec.difficulty}
                    </span>
                    {lec.topics.slice(0, 2).map((tp, tIdx) => (
                      <button
                        key={tIdx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSearchQuery(tp);
                        }}
                        className="truncate max-w-[110px] px-1.5 py-0.2 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20 hover:bg-sky-500/25 cursor-pointer"
                        title={`Filter subtopic: ${tp}`}
                      >
                        #{tp}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Coder Army Syllabus Drawer / Browser (Expandable) */}
      {selectedTrack === 'coder-army' && isSyllabusDrawerOpen && (
        <div className="bg-[#0b0e1a] border border-white/10 rounded-3xl p-4 shadow-xl space-y-3.5 animate-in fade-in duration-150">
          {/* Syllabus Header: Search & Progress Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[11px] font-mono font-bold uppercase tracking-wider">
                Full 16-Module Curriculum
              </span>
              <span className="text-xs font-mono text-slate-400">
                Completed <strong className="text-white">{completedLectures.size}</strong> / {CODER_ARMY_LECTURES.length} ({Math.round((completedLectures.size / Math.max(1, CODER_ARMY_LECTURES.length)) * 100)}%)
              </span>
            </div>

            {/* Lecture Search Input */}
            <div className="relative w-full md:w-80 shrink-0">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search lecture by title, topic or algorithm..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition"
              />
            </div>
          </div>

          {/* Module Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar text-xs">
            <button
              onClick={() => setSelectedModuleId('all')}
              className={`px-3 py-1 rounded-xl whitespace-nowrap transition cursor-pointer font-bold ${
                selectedModuleId === 'all'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10'
              }`}
            >
              All Modules ({CODER_ARMY_LECTURES.length})
            </button>
            {CODER_ARMY_MODULES.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setSelectedModuleId(mod.id)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-xl whitespace-nowrap transition cursor-pointer text-xs ${
                  selectedModuleId === mod.id
                    ? 'bg-amber-400 text-slate-950 font-bold shadow-sm'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10'
                }`}
              >
                <span>{mod.icon}</span>
                <span>{mod.title.split(':')[1]?.trim() || mod.title}</span>
              </button>
            ))}
          </div>

          {/* Lecture Cards Carousel / Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 max-h-56 overflow-y-auto custom-scrollbar pr-1">
            {filteredLectures.map((lec) => {
              const isCurrent = lec.id === activeLectureId;
              const isCompleted = completedLectures.has(lec.id);

              return (
                <div
                  key={lec.id}
                  onClick={() => handleSelectCoderArmyLecture(lec)}
                  className={`p-2.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 text-left ${
                    isCurrent
                      ? 'bg-amber-400/15 border-amber-400/50 shadow-md scale-[1.01]'
                      : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold text-amber-300">
                          L{lec.lectureNumber}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          ⏱️ {lec.duration}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white truncate max-w-[200px]">
                        {lec.title.split(':')[1]?.trim() || lec.title}
                      </h4>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLectureCompleted(lec.id);
                      }}
                      className="p-1 text-slate-400 hover:text-emerald-400 transition"
                      title={isCompleted ? 'Mark as Incomplete' : 'Mark as Completed'}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-600" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-400 flex-wrap">
                    <span className="px-1.5 py-0.2 rounded bg-white/[0.06] border border-white/10">
                      {lec.difficulty}
                    </span>
                    {lec.topics.slice(0, 2).map((tp, tIdx) => (
                      <button
                        key={tIdx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSearchQuery(tp);
                        }}
                        className="truncate max-w-[110px] px-1.5 py-0.2 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20 hover:bg-sky-500/25 cursor-pointer"
                        title={`Filter subtopic: ${tp}`}
                      >
                        #{tp}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Studio Arena: Video Player on Left, Side Panel Interpreter/Debugger on Right */}
      <div
        className={`flex ${
          layoutMode === 'vertical' ? 'flex-col space-y-4' : 'flex-col lg:flex-row gap-4'
        } items-stretch`}
      >
        {/* Left Pane: Embedded YouTube Player & Lecture Header */}
        <div className={`${getVideoWidthClass()} flex flex-col space-y-3`}>
          {/* Video Container Card */}
          <div className="bg-[#080b15] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
            {/* Custom URL Input Bar (if on Custom tab) */}
            {selectedTrack === 'custom' && (
              <form onSubmit={handleLoadCustomVideo} className="p-3 bg-white/[0.03] border-b border-white/10 flex items-center gap-2">
                <input
                  type="text"
                  value={customVideoUrl}
                  onChange={(e) => setCustomVideoUrl(e.target.value)}
                  placeholder="Paste any YouTube Lecture URL (e.g., https://youtu.be/...)"
                  className="flex-1 bg-[#050812] px-3.5 py-1.5 text-xs text-white rounded-xl border border-white/10 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  Embed Video
                </button>
              </form>
            )}

            {/* Responsive 16:9 Aspect Ratio Video Frame */}
            {/* Player Header Ribbon with Live Indicator & Quick Selector */}
            <div className="px-4 py-2.5 bg-white/[0.04] border-b border-white/10 flex flex-wrap items-center justify-between gap-2.5 text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
                <span className="font-bold text-white text-xs truncate">
                  {currentAcademicSubject
                    ? `${currentAcademicSubject.instructor} (${currentAcademicSubject.code})`
                    : selectedTrack === 'coder-army'
                    ? 'Coder Army Masterclass'
                    : selectedTrack === 'curated'
                    ? activeCurated.instructor
                    : 'Custom Stream'}
                </span>

                {/* Jump Selector for Academic Subject */}
                {currentAcademicSubject && (
                  <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-white/10">
                    <span className="text-[10px] font-mono text-slate-400">Topic:</span>
                    <select
                      value={currentSubjectLecture?.id}
                      onChange={(e) => {
                        const target = currentAcademicSubject.lectures.find((l) => l.id === e.target.value);
                        if (target) handleSelectSubjectLecture(target);
                      }}
                      className="bg-[#0b0e1b] text-slate-200 border border-white/15 text-[11px] rounded-lg px-2 py-0.5 focus:outline-none focus:border-amber-400 font-mono cursor-pointer max-w-[220px] truncate"
                    >
                      {currentAcademicSubject.lectures.map((lec) => (
                        <option key={lec.id} value={lec.id}>
                          #{lec.lectureNumber}: {lec.title} ({lec.duration})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Jump Selector for Coder Army */}
                {selectedTrack === 'coder-army' && (
                  <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-white/10">
                    <span className="text-[10px] font-mono text-slate-400">Jump:</span>
                    <select
                      value={activeLectureId}
                      onChange={(e) => {
                        const target = CODER_ARMY_LECTURES.find((l) => l.id === e.target.value);
                        if (target) handleSelectCoderArmyLecture(target);
                      }}
                      className="bg-[#0b0e1b] text-slate-200 border border-white/15 text-[11px] rounded-lg px-2 py-0.5 focus:outline-none focus:border-amber-400 font-mono cursor-pointer max-w-[240px] truncate"
                    >
                      {CODER_ARMY_MODULES.map((mod) => (
                        <optgroup key={mod.id} label={`${mod.title} (${mod.lecturesCount})`}>
                          {CODER_ARMY_LECTURES.filter((l) => l.moduleId === mod.id).map((lec) => (
                            <option key={lec.id} value={lec.id}>
                              L{lec.lectureNumber}: {lec.title.split(':')[1]?.trim() || lec.title} ({lec.duration})
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {/* Theatre Mode Toggle */}
                <button
                  onClick={() => {
                    sound.playPop();
                    setIsTheatreMode(!isTheatreMode);
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition cursor-pointer ${
                    isTheatreMode
                      ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold shadow-sm'
                      : 'bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white border-white/10'
                  }`}
                  title={isTheatreMode ? 'Exit Theatre Mode (T)' : 'Theatre Mode Full-Width (T)'}
                >
                  {isTheatreMode ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                  <span>{isTheatreMode ? 'Exit Theatre' : 'Theatre'}</span>
                </button>

                {/* Watch on YouTube button */}
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideoId}&list=${activePlaylistId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] transition cursor-pointer shadow-sm"
                  title="Watch on official YouTube channel (opens in new tab)"
                >
                  <Play className="w-3 h-3 fill-white" />
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>

                {/* Full Playlist Link */}
                <a
                  href={activePlaylistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white border border-white/10 text-[11px] font-semibold transition cursor-pointer"
                  title="Open full course playlist on YouTube"
                >
                  <span>Full Playlist</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>

            {/* Resilient YouTube Video Player */}
            <ResilientVideoPlayer
              videoId={activeVideoId}
              title={activeTitle}
              playlistId={activePlaylistId}
              playlistUrl={activePlaylistUrl}
              subtitle={
                currentAcademicSubject && currentSubjectLecture
                  ? `${currentAcademicSubject.code} · ${currentSubjectLecture.title}`
                  : selectedTrack === 'coder-army'
                  ? `Rohit Negi · L${activeLecture.lectureNumber}: ${activeLecture.title.split(':')[1]?.trim() || activeLecture.title}`
                  : activeTitle
              }
              initialEmbedMode={embedMode}
              onEmbedModeChange={setEmbedMode}
            />

            {/* Video Footer Metadata & Navigation */}
            <div className="p-4 bg-white/[0.02] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-amber-300 font-bold">
                    {currentAcademicSubject && currentSubjectLecture
                      ? `Topic #${currentSubjectLecture.lectureNumber}`
                      : selectedTrack === 'coder-army'
                      ? `Lecture ${activeLecture.lectureNumber}`
                      : selectedTrack === 'curated'
                      ? activeCurated.instructor
                      : 'Custom Stream'}
                  </span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400 font-mono">
                    ⏱️ {activeDuration}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white truncate max-w-md">
                  {activeTitle}
                </h3>
              </div>

              {/* Prev / Next / Complete Controls */}
              {(selectedTrack === 'coder-army' || !!currentAcademicSubject) && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handlePrevLecture}
                    disabled={currentAcademicSubject ? currentSubjIndex === 0 : currentIndex === 0}
                    className="p-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-30 text-white transition cursor-pointer"
                    title="Previous Lecture"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      const idToToggle = currentAcademicSubject && currentSubjectLecture
                        ? currentSubjectLecture.id
                        : activeLecture.id;
                      toggleLectureCompleted(idToToggle);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-bold text-xs transition cursor-pointer ${
                      completedLectures.has(
                        currentAcademicSubject && currentSubjectLecture
                          ? currentSubjectLecture.id
                          : activeLecture.id
                      )
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                        : 'bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 border-white/10'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>
                      {completedLectures.has(
                        currentAcademicSubject && currentSubjectLecture
                          ? currentSubjectLecture.id
                          : activeLecture.id
                      )
                        ? 'Completed'
                        : 'Mark Done'}
                    </span>
                  </button>

                  <button
                    onClick={handleNextLecture}
                    disabled={
                      currentAcademicSubject
                        ? currentSubjIndex === currentAcademicSubject.lectures.length - 1
                        : currentIndex === CODER_ARMY_LECTURES.length - 1
                    }
                    className="p-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-30 text-white transition cursor-pointer"
                    title="Next Lecture"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Pane: Multi-Compiler Interpreter, Step Debugger, Terminal & Notes */}
        <div className={`${getCodeWidthClass()} min-h-[580px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col`}>
          <DebuggerSidePanel
            currentLanguage={currentLanguage}
            onLanguageChange={handleLanguageChange}
            code={code}
            onCodeChange={setCode}
            debugSteps={currentAcademicSubject ? [] : activeLecture.debugSteps || []}
            lectureTitle={activeTitle}
            lectureNotes={activeNotes}
            subjectId={currentAcademicSubject ? currentAcademicSubject.id : selectedTrack}
          />
        </div>
      </div>
    </div>
  );
};
