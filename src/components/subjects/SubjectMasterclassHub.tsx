import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Video,
  Brain,
  Code2,
  Layers,
  CheckCircle2,
  Circle,
  Play,
  ChevronLeft,
  ChevronRight,
  Search,
  Sparkles,
  Terminal,
  Lightbulb,
  Eye,
  Trophy,
  BookOpen,
  RotateCcw,
  Clock,
  Download,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCourse, ActiveSaga } from '../../context/CourseContext';
import { getSubjectById } from '../../data/otherSubjectsData';
import {
  getQuizzesForSubject,
  getCodingChallengesForSubject,
  ChallengeDifficulty,
  SubjectQuizQuestion,
  SubjectCodingChallenge,
} from '../../data/subjectQuizzesAndCodingData';
import { ResilientVideoPlayer } from '../common/ResilientVideoPlayer';
import { SubjectCodeInterpreter } from '../common/SubjectCodeInterpreter';
import { executeUniversalCode, CodeExecutionOutcome } from '../../utils/universalCodeRunner';
import { SupportedLanguage } from '../../utils/languageTemplates';
import { sound } from '../../utils/soundEffects';
import { recordLearningMistake } from '../../utils/fsrsMistakeEngine';
import { scheduleCloudProgressSync } from '../../utils/cloudProgressSync';

interface SubjectMasterclassHubProps {
  subjectId: 'discrete-math' | 'dba' | 'system-design' | 'ml-ai' | 'crypto-blockchain';
}

const STORAGE_KEY_COMPLETED_LECTURES = 'ada_coder_army_completed_lectures';
const STORAGE_KEY_QUIZZES = 'ada_subject_quizzes_solved';
const STORAGE_KEY_CODING = 'ada_subject_coding_solved';

export const SubjectMasterclassHub: React.FC<SubjectMasterclassHubProps> = ({ subjectId }) => {
  const { sagaTabs, setSagaSubTab, addXP, triggerBurst } = useCourse();

  const subject = getSubjectById(subjectId)!;
  const quizzes = useMemo(() => getQuizzesForSubject(subjectId), [subjectId]);
  const codingChallenges = useMemo(() => getCodingChallengesForSubject(subjectId), [subjectId]);

  type HubTab = 'lectures' | 'quizzes' | 'coding' | 'blueprint';
  const activeTab = (sagaTabs[subjectId as ActiveSaga] || 'lectures') as HubTab;
  const setActiveTab = (tab: HubTab) => setSagaSubTab(tab, subjectId as ActiveSaga);

  // Completed progress persistence
  const [completedLectures, setCompletedLectures] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_COMPLETED_LECTURES) || '[]'));
    } catch {
      return new Set();
    }
  });
  const [solvedQuizzes, setSolvedQuizzes] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_QUIZZES) || '[]'));
    } catch {
      return new Set();
    }
  });
  const [solvedCoding, setSolvedCoding] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY_CODING) || '[]'));
    } catch {
      return new Set();
    }
  });

  // Lecture state
  const [activeLectureId, setActiveLectureId] = useState<string>(subject.lectures[0]?.id || '');
  const [lectureSearch, setLectureSearch] = useState<string>('');
  const [lectureDifficulty, setLectureDifficulty] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [lectureLang, setLectureLang] = useState<SupportedLanguage>('python');
  const [lectureCode, setLectureCode] = useState<string>('');
  const [lectureRunOut, setLectureRunOut] = useState<CodeExecutionOutcome | null>(null);
  const [lectureRunning, setLectureRunning] = useState<boolean>(false);

  // Quiz state
  const [quizDifficulty, setQuizDifficulty] = useState<'All' | ChallengeDifficulty>('All');
  const [quizSelections, setQuizSelections] = useState<Record<string, number>>({});
  const [quizCorrectMap, setQuizCorrectMap] = useState<Record<string, boolean>>({});

  // Coding lab state
  const [codingDifficulty, setCodingDifficulty] = useState<'All' | ChallengeDifficulty>('All');
  const [selectedChallengeId, setSelectedChallengeId] = useState<string>(
    codingChallenges[0]?.id || ''
  );
  const [labCode, setLabCode] = useState<string>(codingChallenges[0]?.starterCode || '');
  const [labLang, setLabLang] = useState<SupportedLanguage>(
    codingChallenges[0]?.language || 'python'
  );
  const [labRunning, setLabRunning] = useState<boolean>(false);
  const [labOutput, setLabOutput] = useState<CodeExecutionOutcome | null>(null);
  const [labVerdict, setLabVerdict] = useState<Record<string, { ok: boolean; msg: string }>>({});
  const [showHint, setShowHint] = useState<boolean>(false);
  const [showSolution, setShowSolution] = useState<boolean>(false);

  // Timed Mock Exam state (15 minutes = 900s)
  const [mockExamActive, setMockExamActive] = useState<boolean>(false);
  const [mockSecondsLeft, setMockSecondsLeft] = useState<number>(900);
  const [mockSubmitted, setMockSubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (!mockExamActive || mockSubmitted) return;
    const timer = window.setInterval(() => {
      setMockSecondsLeft((prev) => {
        if (prev <= 1) {
          setMockSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mockExamActive, mockSubmitted]);

  // Reset per-subject selections when subjectId changes
  useEffect(() => {
    const firstLec = subject.lectures[0];
    if (firstLec) {
      setActiveLectureId(firstLec.id);
      const lang: SupportedLanguage = firstLec.starterCodes.python
        ? 'python'
        : firstLec.starterCodes.sql
        ? 'sql'
        : 'cpp';
      setLectureLang(lang);
      setLectureCode(firstLec.starterCodes[lang] || '');
      setLectureRunOut(null);
    }
    const firstCh = codingChallenges[0];
    if (firstCh) {
      setSelectedChallengeId(firstCh.id);
      setLabCode(firstCh.starterCode);
      setLabLang(firstCh.language);
      setLabOutput(null);
      setShowHint(false);
      setShowSolution(false);
    }
  }, [subjectId]);

  const activeLecture = useMemo(
    () => subject.lectures.find((l) => l.id === activeLectureId) || subject.lectures[0],
    [subject, activeLectureId]
  );

  const filteredLectures = useMemo(() => {
    const q = lectureSearch.trim().toLowerCase();
    return subject.lectures.filter((l) => {
      const diffOk = lectureDifficulty === 'All' || l.difficulty === lectureDifficulty;
      const queryOk =
        !q ||
        l.title.toLowerCase().includes(q) ||
        l.topics.some((t) => t.toLowerCase().includes(q));
      return diffOk && queryOk;
    });
  }, [subject, lectureSearch, lectureDifficulty]);

  const activeLectureIndex = subject.lectures.findIndex((l) => l.id === activeLecture?.id);

  const selectLecture = (lecId: string) => {
    const target = subject.lectures.find((l) => l.id === lecId);
    if (!target) return;
    sound.playPop();
    setActiveLectureId(target.id);
    const preferred =
      target.starterCodes[lectureLang] !== undefined
        ? lectureLang
        : target.starterCodes.python
        ? 'python'
        : target.starterCodes.sql
        ? 'sql'
        : 'cpp';
    setLectureLang(preferred);
    setLectureCode(target.starterCodes[preferred] || '');
    setLectureRunOut(null);
  };

  const toggleLectureDone = (lecId: string) => {
    sound.playPop();
    setCompletedLectures((prev) => {
      const next = new Set(prev);
      if (next.has(lecId)) {
        next.delete(lecId);
      } else {
        next.add(lecId);
        sound.playSuccess();
        addXP(30, `${subject.code}: Lecture Completed`);
        triggerBurst('🎬 +30 XP!', 'Lecture marked complete!', 'star');
      }
      try {
        localStorage.setItem(STORAGE_KEY_COMPLETED_LECTURES, JSON.stringify([...next]));
        scheduleCloudProgressSync();
      } catch {}
      return next;
    });
  };

  const handleRunLectureCode = async (stdin?: string) => {
    setLectureRunning(true);
    sound.playPop();
    try {
      const res = await executeUniversalCode(lectureLang, lectureCode, { stdin });
      setLectureRunOut(res);
      if (res.success) sound.playSuccess();
      else sound.playError();
    } catch (err: any) {
      setLectureRunOut({
        success: false,
        output: '',
        error: err.message,
        executionTimeMs: 0,
      });
    } finally {
      setLectureRunning(false);
    }
  };

  const handleAnswerQuiz = (quiz: SubjectQuizQuestion, optIndex: number) => {
    setQuizSelections((prev) => ({ ...prev, [quiz.id]: optIndex }));
    const ok = optIndex === quiz.correctIndex;
    setQuizCorrectMap((prev) => ({ ...prev, [quiz.id]: ok }));
    if (ok) {
      sound.playSuccess();
      if (!solvedQuizzes.has(quiz.id)) {
        const next = new Set(solvedQuizzes);
        next.add(quiz.id);
        setSolvedQuizzes(next);
        try {
          localStorage.setItem(STORAGE_KEY_QUIZZES, JSON.stringify([...next]));
          scheduleCloudProgressSync();
        } catch {}
        addXP(quiz.xp, `${subject.code} Quiz Mastery`);
        triggerBurst(`🧠 +${quiz.xp} XP!`, `${quiz.topic} mastered!`, 'star');
        confetti({ particleCount: 45, spread: 55, origin: { y: 0.7 } });
      }
    } else {
      sound.playError();
      recordLearningMistake({
        id: `quiz-${quiz.id}`,
        subjectId: subject.code,
        topic: quiz.topic,
        prompt: quiz.question,
        answer: `Correct Answer: ${quiz.options[quiz.correctIndex]}\n\n${quiz.explanation}`,
      });
    }
  };

  const activeChallenge: SubjectCodingChallenge | undefined =
    codingChallenges.find((c) => c.id === selectedChallengeId) || codingChallenges[0];

  const handleSelectChallenge = (ch: SubjectCodingChallenge) => {
    sound.playPop();
    setSelectedChallengeId(ch.id);
    setLabLang(ch.language);
    setLabCode(ch.starterCode);
    setLabOutput(null);
    setShowHint(false);
    setShowSolution(false);
  };

  const handleRunAndVerifyLab = async (stdin?: string) => {
    if (!activeChallenge) return;
    setLabRunning(true);
    sound.playPop();
    try {
      const res = await executeUniversalCode(labLang, labCode, { stdin });
      setLabOutput(res);
      const outLower = (res.output || '').toLowerCase();
      const testCases = activeChallenge.testCases?.length
        ? activeChallenge.testCases
        : [{ label: 'Output Validation', expectedSubstring: activeChallenge.expectedOutputContains }];
      const failedCase = testCases.find(
        (tc) => !outLower.includes(tc.expectedSubstring.toLowerCase())
      );
      const passed = res.success && !failedCase;
      if (passed) {
        sound.playSuccess();
        setLabVerdict((prev) => ({
          ...prev,
          [activeChallenge.id]: {
            ok: true,
            msg: `All ${testCases.length} check(s) passed in ${res.executionTimeMs}ms.`,
          },
        }));
        if (!solvedCoding.has(activeChallenge.id)) {
          const next = new Set(solvedCoding);
          next.add(activeChallenge.id);
          setSolvedCoding(next);
          try {
            localStorage.setItem(STORAGE_KEY_CODING, JSON.stringify([...next]));
            scheduleCloudProgressSync();
          } catch {}
          addXP(activeChallenge.xp, `${subject.code} Lab Solved`);
          triggerBurst(`💻 +${activeChallenge.xp} XP!`, `Solved: ${activeChallenge.title}`, 'zap');
          confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
        }
      } else {
        sound.playError();
        recordLearningMistake({
          id: `coding-${activeChallenge.id}`,
          subjectId: subject.code,
          topic: activeChallenge.topic,
          prompt: `${activeChallenge.title}: ${activeChallenge.prompt}`,
          answer: activeChallenge.solutionCode,
        });
        setLabVerdict((prev) => ({
          ...prev,
          [activeChallenge.id]: {
            ok: false,
            msg: res.success
              ? `Failed check "${failedCase?.label}" — expected output containing "${failedCase?.expectedSubstring}". Got: ${(res.output || '(empty)').slice(0, 120)}`
              : `Execution Error: ${res.error || res.output}`,
          },
        }));
      }
    } catch (err: any) {
      sound.playError();
      setLabVerdict((prev) => ({
        ...prev,
        [activeChallenge.id]: { ok: false, msg: err.message },
      }));
    } finally {
      setLabRunning(false);
    }
  };

  const lecturesDoneCount = subject.lectures.filter((l) => completedLectures.has(l.id)).length;
  const quizzesDoneCount = quizzes.filter((q) => solvedQuizzes.has(q.id)).length;
  const codingDoneCount = codingChallenges.filter((c) => solvedCoding.has(c.id)).length;
  const totalItems = subject.lectures.length + quizzes.length + codingChallenges.length;
  const completedTotal = lecturesDoneCount + quizzesDoneCount + codingDoneCount;
  const masteryPct = totalItems > 0 ? Math.round((completedTotal / totalItems) * 100) : 0;

  const filteredQuizzes = quizzes.filter(
    (q) => quizDifficulty === 'All' || q.difficulty === quizDifficulty
  );

  const handleExportRevisionSheet = () => {
    sound.playPop();
    const lines: string[] = [
      `# ${subject.title} (${subject.code}) — Revision & Solution Sheet`,
      `Generated: ${new Date().toLocaleString()} | Overall Mastery: ${masteryPct}%`,
      '',
      `## 1. Lecture Notes (${lecturesDoneCount}/${subject.lectures.length} Completed)`,
      ...subject.lectures.map(
        (l) =>
          `- [${completedLectures.has(l.id) ? 'x' : ' '}] **L${l.lectureNumber}: ${l.title}** (${l.duration}) — ${l.detailedNotes.slice(0, 180).replace(/\n/g, ' ')}`
      ),
      '',
      `## 2. Quiz Q&A & Mistakes (${quizzesDoneCount}/${quizzes.length} Mastered)`,
      ...quizzes.map(
        (q, i) =>
          `### Q${i + 1}. ${q.question}\n- **Topic:** ${q.topic} (${q.difficulty})\n- **Answer:** ${q.options[q.correctIndex]}\n- **Explanation:** ${q.explanation}`
      ),
      '',
      `## 3. Coding Lab Solutions (${codingDoneCount}/${codingChallenges.length} Solved)`,
      ...codingChallenges.map(
        (c) =>
          `### ${c.title} (${c.language.toUpperCase()} · ${c.difficulty})\n${c.prompt}\n\n\`\`\`${c.language}\n${c.solutionCode}\n\`\`\``
      ),
    ];
    const blob = new Blob([lines.join('\n\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ada-hub-${subjectId}-revision-sheet.md`;
    a.click();
    URL.revokeObjectURL(url);
    sound.playSuccess();
  };

  const mockCorrectCount = quizzes.filter((q) => quizSelections[q.id] === q.correctIndex).length;
  const mockAnsweredCount = quizzes.filter((q) => quizSelections[q.id] !== undefined).length;

  return (
    <motion.div
      key={subjectId}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6"
    >
      {/* 1. SUBJECT HERO & ONLY-ITS-CATEGORIES TAB DECK */}
      <div className="sys-panel rounded-3xl p-5 sm:p-7 relative overflow-hidden space-y-5">
        <div className="sys-scanline" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl border border-white/15 shrink-0 shadow-lg"
              style={{ backgroundColor: `${subject.color}22` }}
            >
              {subject.icon}
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 font-mono text-[11px] font-bold border border-white/10">
                  {subject.code}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-mono text-[11px] font-semibold border border-emerald-500/30">
                  {subject.lectures.length} Verified Videos · {quizzes.length} Quizzes · {codingChallenges.length} Coding Labs
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {subject.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                {subject.description}
              </p>
            </div>
          </div>

          {/* Right Mastery Progress Card */}
          <div className="lg:w-64 p-4 rounded-2xl bg-black/35 border border-white/10 space-y-2 shrink-0">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Subject Mastery</span>
              <span className="text-amber-300 font-bold tabular-nums">{masteryPct}%</span>
            </div>
            <div className="sys-bar-track sys-bar-track-lg">
              <div
                className="sys-bar-fill"
                style={{
                  width: `${Math.max(4, masteryPct)}%`,
                  background: `linear-gradient(90deg, ${subject.color}, #F59E0B)`,
                }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-slate-400 tabular-nums">
              <span>🎬 {lecturesDoneCount}/{subject.lectures.length}</span>
              <span>🧠 {quizzesDoneCount}/{quizzes.length}</span>
              <span>💻 {codingDoneCount}/{codingChallenges.length}</span>
            </div>
          </div>
        </div>

        {/* Category Tabs Bar (Synced with VerticalSidebar & TopHeaderBar) */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'lectures' as HubTab, label: `Video Lectures (${subject.lectures.length})`, icon: Video },
            { id: 'quizzes' as HubTab, label: `Quizzes Arena (${quizzes.length})`, icon: Brain },
            { id: 'coding' as HubTab, label: `Coding Labs (${codingChallenges.length})`, icon: Code2 },
            { id: 'blueprint' as HubTab, label: `Topic Blueprint (${subject.keyTopics.length})`, icon: Layers },
          ].map((t) => {
            const Icon = t.icon;
            const isOn = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  sound.playPop();
                  setActiveTab(t.id);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  isOn
                    ? 'bg-amber-400 text-slate-950 shadow-md'
                    : 'bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border border-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                sound.playPop();
                setActiveTab('quizzes');
                if (!mockExamActive) {
                  setMockExamActive(true);
                  setMockSubmitted(false);
                  setMockSecondsLeft(900);
                } else {
                  setMockExamActive(false);
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                mockExamActive
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/50'
                  : 'bg-fuchsia-500/15 hover:bg-fuchsia-500/25 text-fuchsia-300 border-fuchsia-500/30'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{mockExamActive ? 'Exit Mock Exam' : 'Mock Exam (15m)'}</span>
            </button>
            <button
              type="button"
              onClick={handleExportRevisionSheet}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition cursor-pointer"
              title="Download Markdown Revision & Solution Sheet"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Sheet (.md)</span>
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: VIDEO LECTURES, NOTES & INLINE CODE SANDBOX                     */}
      {/* ===================================================================== */}
      {activeTab === 'lectures' && activeLecture && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 8 Cols: Player + Notes + Code Sandbox */}
          <div className="lg:col-span-8 space-y-5">
            <div className="sys-panel rounded-3xl overflow-hidden">
              <ResilientVideoPlayer
                videoId={activeLecture.videoId}
                title={activeLecture.title}
                playlistId={subject.playlistId}
                playlistUrl={subject.playlistUrl}
                subtitle={`${subject.code} · Lecture #${activeLecture.lectureNumber} (${activeLecture.duration})`}
                showPlaylistToggle={true}
              />

              {/* Prev / Complete / Next Footer */}
              <div className="p-4 flex flex-wrap items-center justify-between gap-3 bg-white/[0.02]">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-amber-300">
                    <span>Lecture #{activeLecture.lectureNumber}</span>
                    <span>•</span>
                    <span>⏱️ {activeLecture.duration}</span>
                    <span>•</span>
                    <span>{activeLecture.difficulty}</span>
                  </div>
                  <h2 className="text-base font-bold text-white mt-0.5">{activeLecture.title}</h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() =>
                      activeLectureIndex > 0 &&
                      selectLecture(subject.lectures[activeLectureIndex - 1].id)
                    }
                    disabled={activeLectureIndex <= 0}
                    className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-30 text-white cursor-pointer"
                    title="Previous Lecture"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => toggleLectureDone(activeLecture.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      completedLectures.has(activeLecture.id)
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-amber-300'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {completedLectures.has(activeLecture.id) ? 'Completed' : 'Mark Done (+30 XP)'}
                    </span>
                  </button>

                  <button
                    onClick={() =>
                      activeLectureIndex < subject.lectures.length - 1 &&
                      selectLecture(subject.lectures[activeLectureIndex + 1].id)
                    }
                    disabled={activeLectureIndex >= subject.lectures.length - 1}
                    className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-30 text-white cursor-pointer"
                    title="Next Lecture"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Detailed Academic Notes & Runnable Code Lab */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="sys-panel rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-white">Academic Lecture Notes</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeLecture.topics.map((tp, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        sound.playPop();
                        setLectureSearch(tp);
                      }}
                      title={`Filter syllabus by subtopic: ${tp}`}
                      className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.06] hover:bg-amber-400/20 text-cyan-300 hover:text-amber-200 border border-white/10 hover:border-amber-400/40 cursor-pointer transition"
                    >
                      #{tp}
                    </button>
                  ))}
                </div>
                <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-line font-mono bg-black/30 p-3 rounded-xl border border-white/5 max-h-72 overflow-y-auto custom-scrollbar">
                  {activeLecture.detailedNotes}
                </div>
              </div>

              <SubjectCodeInterpreter
                title="Lecture Coding Interpreter"
                language={lectureLang}
                onLanguageChange={(l) => {
                  setLectureLang(l);
                  if (activeLecture.starterCodes[l]) {
                    setLectureCode(activeLecture.starterCodes[l]!);
                  }
                }}
                code={lectureCode}
                onCodeChange={setLectureCode}
                onRun={handleRunLectureCode}
                onReset={() => {
                  sound.playPop();
                  setLectureCode(
                    activeLecture.starterCodes[lectureLang] ||
                      activeLecture.starterCodes.python ||
                      `# ${activeLecture.title}\n`
                  );
                  setLectureRunOut(null);
                }}
                isRunning={lectureRunning}
                output={lectureRunOut}
                runButtonLabel="Run"
                heightClass="h-52"
              />
            </div>
          </div>

          {/* Right 4 Cols: Topic Syllabus Navigator */}
          <div className="lg:col-span-4 sys-panel rounded-3xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-extrabold text-white">
                Course Syllabus ({subject.lectures.length})
              </h3>
              <span className="text-[11px] font-mono text-emerald-400 font-bold tabular-nums">
                {lecturesDoneCount}/{subject.lectures.length} Done
              </span>
            </div>

            <div className="relative flex gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={lectureSearch}
                  onChange={(e) => setLectureSearch(e.target.value)}
                  placeholder="Search topic or subtopic..."
                  className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>
              {lectureSearch && (
                <button
                  onClick={() => setLectureSearch('')}
                  className="px-2.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-[11px] text-slate-300 border border-white/10 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => {
                    sound.playPop();
                    setLectureDifficulty(lvl);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition cursor-pointer ${
                    lectureDifficulty === lvl
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {subject.keyTopics.slice(0, 12).map((kt, idx) => {
                const shortKw = kt.split(/[(:]/)[0].trim();
                const isActiveSub = lectureSearch.toLowerCase() === shortKw.toLowerCase();
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      sound.playPop();
                      setLectureSearch(isActiveSub ? '' : shortKw);
                    }}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono whitespace-nowrap border cursor-pointer transition ${
                      isActiveSub
                        ? 'bg-cyan-400 text-slate-950 border-cyan-300 font-bold'
                        : 'bg-white/[0.03] text-cyan-300/90 border-white/10 hover:bg-cyan-500/15'
                    }`}
                  >
                    #{shortKw}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
              {filteredLectures.map((lec) => {
                const isSelected = lec.id === activeLecture.id;
                const isDone = completedLectures.has(lec.id);
                return (
                  <button
                    key={lec.id}
                    onClick={() => selectLecture(lec.id)}
                    className={`w-full text-left p-3 rounded-2xl border transition cursor-pointer flex items-start gap-2.5 ${
                      isSelected
                        ? 'bg-amber-400/15 border-amber-400/50 shadow-md'
                        : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : isSelected ? (
                        <Play className="w-4 h-4 text-amber-400 fill-amber-400" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-600" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span className="text-amber-300 font-bold">L{lec.lectureNumber}</span>
                        <span>{lec.duration}</span>
                      </div>
                      <div className="text-xs font-bold text-white line-clamp-2 mt-0.5">
                        {lec.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: INTERACTIVE QUIZZES ARENA                                      */}
      {/* ===================================================================== */}
      {activeTab === 'quizzes' && (
        <div className="space-y-5">
          <div className="sys-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono text-slate-400">Difficulty Filter:</span>
              {(['All', 'Easy', 'Medium', 'Hard', 'Extreme'] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => {
                    sound.playPop();
                    setQuizDifficulty(diff);
                  }}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer ${
                    quizDifficulty === diff
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-white/[0.05] text-slate-300 hover:bg-white/[0.1] border border-white/10'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
            <div className="text-xs font-mono text-emerald-300 font-bold tabular-nums">
              Mastered {quizzesDoneCount}/{quizzes.length} Questions
            </div>
          </div>

          {mockExamActive && (
            <div className="sys-panel rounded-2xl p-4 !border-fuchsia-500/40 bg-fuchsia-500/[0.06] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-fuchsia-400 animate-pulse" />
                <div>
                  <div className="text-xs font-extrabold text-white">
                    TIMED 15-MIN MOCK EXAM · {subject.code}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Answered {mockAnsweredCount}/{quizzes.length} · Score: {mockCorrectCount}/{quizzes.length} · Mistakes auto-sync to FSRS-5 Power Cards
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-xl bg-black/60 border border-fuchsia-500/40 font-mono text-sm font-black text-amber-300 tabular-nums">
                  {String(Math.floor(mockSecondsLeft / 60)).padStart(2, '0')}:
                  {String(mockSecondsLeft % 60).padStart(2, '0')}
                </span>
                {!mockSubmitted ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMockSubmitted(true);
                      sound.playSuccess();
                      addXP(mockCorrectCount * 10, `${subject.code} Timed Mock Exam`);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs cursor-pointer"
                  >
                    Finish & Grade (+{mockCorrectCount * 10} XP)
                  </button>
                ) : (
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">
                    Submitted ({Math.round((mockCorrectCount / Math.max(1, quizzes.length)) * 100)}%)
                  </span>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredQuizzes.map((q, idx) => {
              const selected = quizSelections[q.id];
              const isSolved = solvedQuizzes.has(q.id);
              const answeredOk = quizCorrectMap[q.id];
              return (
                <div
                  key={q.id}
                  className={`sys-panel rounded-2xl p-5 space-y-3 ${
                    isSolved ? '!border-emerald-500/40' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300 font-bold">
                        Q{idx + 1} · {q.topic}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                        {q.difficulty} · +{q.xp} XP
                      </span>
                    </div>
                    {isSolved && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </div>

                  <h3 className="text-sm font-bold text-white leading-relaxed">{q.question}</h3>

                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const picked = selected === optIdx;
                      const correctOpt = optIdx === q.correctIndex;
                      let cls =
                        'bg-white/[0.03] hover:bg-white/[0.08] border-white/10 text-slate-300';
                      if (selected !== undefined) {
                        if (correctOpt) {
                          cls =
                            'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 font-semibold';
                        } else if (picked) {
                          cls = 'bg-rose-500/20 border-rose-400/60 text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleAnswerQuiz(q, optIdx)}
                          className={`w-full text-left px-3 py-2 rounded-xl border text-xs flex items-center gap-2.5 transition cursor-pointer ${cls}`}
                        >
                          <span className="w-5 h-5 rounded bg-black/40 border border-white/10 flex items-center justify-center font-mono text-[10px] shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selected !== undefined && (
                    <div
                      className={`p-3 rounded-xl border text-xs leading-relaxed ${
                        answeredOk || isSolved
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                          : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                      }`}
                    >
                      <strong className="block mb-0.5">
                        {answeredOk ? '✅ Correct!' : '💡 Explanation:'}
                      </strong>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: HANDS-ON CODING LABS                                           */}
      {/* ===================================================================== */}
      {activeTab === 'coding' && activeChallenge && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 4 Cols: Challenge Selector & Prompt */}
          <div className="lg:col-span-4 space-y-4">
            <div className="sys-panel rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-cyan-400" />
                  <span>Select Coding Lab ({codingChallenges.length})</span>
                </h3>
                <span className="text-xs font-mono text-emerald-400 font-bold tabular-nums">
                  {codingDoneCount}/{codingChallenges.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 pb-1">
                {(['All', 'Easy', 'Medium', 'Hard', 'Extreme'] as const).map((d) => (
                  <button
                    key={d}
                    onClick={() => {
                      sound.playPop();
                      setCodingDifficulty(d);
                    }}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold border cursor-pointer transition ${
                      codingDifficulty === d
                        ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                        : 'bg-white/[0.04] text-slate-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>

              {(codingDifficulty === 'All'
                ? codingChallenges
                : codingChallenges.filter((c) => c.difficulty === codingDifficulty)
              ).map((ch, i) => {
                const isCurr = ch.id === activeChallenge.id;
                const isDone = solvedCoding.has(ch.id);
                return (
                  <button
                    key={ch.id}
                    onClick={() => handleSelectChallenge(ch)}
                    className={`w-full text-left p-3 rounded-xl border transition cursor-pointer flex items-center justify-between gap-2 ${
                      isCurr
                        ? 'bg-cyan-500/15 border-cyan-400/50 text-white'
                        : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/10 text-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono text-cyan-300 font-bold">
                        Q{i + 1} · {ch.difficulty} · +{ch.xp} XP
                      </div>
                      <div className="text-xs font-bold truncate mt-0.5">{ch.title}</div>
                    </div>
                    {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="sys-panel rounded-2xl p-4 space-y-3">
              <h4 className="text-sm font-bold text-white">{activeChallenge.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{activeChallenge.prompt}</p>
              <div className="text-[11px] font-mono text-slate-400 bg-black/35 px-3 py-2 rounded-xl border border-white/10">
                Expected output check:{' '}
                <strong className="text-emerald-300">{activeChallenge.expectedOutputContains}</strong>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-amber-300 border border-white/10 text-xs cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
                <button
                  onClick={() => setShowSolution((s) => !s)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-cyan-300 border border-white/10 text-xs cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{showSolution ? 'Hide Reference' : 'Reference'}</span>
                </button>
              </div>
              {showHint && (
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                  💡 {activeChallenge.hint}
                </div>
              )}
              {showSolution && (
                <pre className="p-2.5 rounded-xl bg-black/60 border border-white/10 text-[11px] font-mono text-emerald-300 overflow-x-auto">
                  {activeChallenge.solutionCode}
                </pre>
              )}
            </div>
          </div>

          {/* Right 8 Cols: Interactive Coding Interpreter & Automated Grading */}
          <div className="lg:col-span-8">
            <SubjectCodeInterpreter
              title={`Coding Interpreter · ${activeChallenge.title}`}
              problemId={activeChallenge.id}
              problemStatement={activeChallenge.prompt}
              testCases={
                activeChallenge.testCases?.length
                  ? activeChallenge.testCases
                  : [
                      {
                        label: 'Primary Output Check',
                        expectedSubstring: activeChallenge.expectedOutputContains,
                      },
                    ]
              }
              language={labLang}
              onLanguageChange={setLabLang}
              code={labCode}
              onCodeChange={setLabCode}
              onRun={handleRunAndVerifyLab}
              onReset={() => {
                sound.playPop();
                setLabCode(activeChallenge.starterCode);
                setLabOutput(null);
              }}
              isRunning={labRunning}
              output={labOutput}
              verdict={labVerdict[activeChallenge.id] || null}
              runButtonLabel="Run & Verify Solution"
              heightClass="h-80"
            />
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: TOPIC BLUEPRINT & PROGRESS MATRIX                              */}
      {/* ===================================================================== */}
      {activeTab === 'blueprint' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subject.keyTopics.map((topicTitle, idx) => {
            const norm = topicTitle.toLowerCase().split(/[(:]/)[0].trim();
            const matchingLec =
              subject.lectures.find(
                (l) =>
                  l.title.toLowerCase().includes(norm) ||
                  l.topics.some((tp) => tp.toLowerCase().includes(norm))
              ) ||
              subject.lectures[idx] ||
              subject.lectures[idx % subject.lectures.length];
            const isLecDone = matchingLec ? completedLectures.has(matchingLec.id) : false;
            return (
              <div
                key={idx}
                onClick={() => {
                  if (matchingLec) {
                    selectLecture(matchingLec.id);
                    setActiveTab('lectures');
                  }
                }}
                className={`sys-panel sys-panel-interactive p-4 rounded-2xl cursor-pointer space-y-2.5 ${
                  isLecDone ? '!border-emerald-500/40' : ''
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-white/10 text-amber-300 font-bold">
                    Module #{idx + 1}
                  </span>
                  {isLecDone ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                    </span>
                  ) : (
                    <span className="text-slate-400">Open Lecture →</span>
                  )}
                </div>
                <h4 className="text-sm font-bold text-white leading-snug">{topicTitle}</h4>
                <div className="sys-bar-track">
                  <div
                    className="sys-bar-fill"
                    style={{
                      width: isLecDone ? '100%' : '15%',
                      background: isLecDone
                        ? 'linear-gradient(90deg, #10B981, #34D399)'
                        : `linear-gradient(90deg, ${subject.color}, #F59E0B)`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};
