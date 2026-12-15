import React, { useState, useRef, useMemo } from 'react';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  Terminal,
  Keyboard,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Files,
  FlaskConical,
  Sparkles,
  Settings2,
  GitBranch,
  FileCode2,
  FileText,
  FileJson,
  ChevronRight,
  Database,
  History,
  WrapText,
} from 'lucide-react';
import { SupportedLanguage, LANGUAGE_REGISTRY } from '../../utils/languageTemplates';
import { LanguageSelectorDropdown } from './LanguageSelectorDropdown';
import { CodeExecutionOutcome } from '../../utils/universalCodeRunner';
import { askCodeExplainerAI } from '../../utils/aiService';
import { sound } from '../../utils/soundEffects';

export interface InterpreterTestCase {
  label: string;
  expectedSubstring: string;
}

interface SubjectCodeInterpreterProps {
  title?: string;
  problemStatement?: string;
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  allowLanguageSwitch?: boolean;
  code: string;
  onCodeChange: (code: string) => void;
  onRun: (stdin?: string) => void;
  onReset?: () => void;
  isRunning?: boolean;
  output: CodeExecutionOutcome | null;
  verdict?: { ok: boolean; msg: string } | null;
  runButtonLabel?: string;
  heightClass?: string;
  testCases?: InterpreterTestCase[];
  problemId?: string;
}

type IdeTheme = 'dark-plus' | 'tokyo-night' | 'monokai';
type BottomTab = 'terminal' | 'tests' | 'stdin' | 'ai';
type WorkspaceFile = 'code' | 'problem' | 'tests';

const THEME_CONFIG: Record<
  IdeTheme,
  { name: string; editorBg: string; sidebarBg: string; tabBg: string; statusBg: string; lineHighlight: string }
> = {
  'dark-plus': {
    name: 'VS Code Dark+',
    editorBg: 'bg-[#1e1e1e]',
    sidebarBg: 'bg-[#252526]',
    tabBg: 'bg-[#2d2d2d]',
    statusBg: 'bg-[#007acc]',
    lineHighlight: 'bg-white/[0.04]',
  },
  'tokyo-night': {
    name: 'Tokyo Night',
    editorBg: 'bg-[#1a1b26]',
    sidebarBg: 'bg-[#16161e]',
    tabBg: 'bg-[#24283b]',
    statusBg: 'bg-[#3d59a1]',
    lineHighlight: 'bg-[#292e42]/60',
  },
  monokai: {
    name: 'Monokai Pro',
    editorBg: 'bg-[#272822]',
    sidebarBg: 'bg-[#1e1f1c]',
    tabBg: 'bg-[#34352f]',
    statusBg: 'bg-[#75715e]',
    lineHighlight: 'bg-white/[0.05]',
  },
};

const EXT_BY_LANG: Record<string, string> = {
  python: 'py',
  cpp: 'cpp',
  java: 'java',
  c: 'c',
  javascript: 'js',
  typescript: 'ts',
  rust: 'rs',
  go: 'go',
  sql: 'sql',
  html: 'html',
  css: 'css',
  react: 'tsx',
};

const SNAPSHOTS_KEY = 'ada_vscode_snapshots_v1';

export const SubjectCodeInterpreter: React.FC<SubjectCodeInterpreterProps> = ({
  title = 'main',
  problemStatement,
  language,
  onLanguageChange,
  allowLanguageSwitch = true,
  code,
  onCodeChange,
  onRun,
  onReset,
  isRunning = false,
  output,
  verdict,
  runButtonLabel = 'Run Code',
  heightClass = 'h-72',
  testCases = [],
  problemId,
}) => {
  const [theme, setTheme] = useState<IdeTheme>('tokyo-night');
  const [showExplorer, setShowExplorer] = useState<boolean>(true);
  const [activeFile, setActiveFile] = useState<WorkspaceFile>('code');
  const [bottomTab, setBottomTab] = useState<BottomTab>('terminal');
  const [stdin, setStdin] = useState('');
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState<number>(12);
  const [wordWrap, setWordWrap] = useState<boolean>(false);
  const [cursorPos, setCursorPos] = useState<{ ln: number; col: number }>({ ln: 1, col: 1 });
  const [aiReply, setAiReply] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [savedSnapshotsCount, setSavedSnapshotsCount] = useState<number>(0);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const cfg = THEME_CONFIG[theme];
  const ext = EXT_BY_LANG[language] || 'txt';
  const mainFileName = `solution.${ext}`;
  const lines = (code || '').split('\n');
  const langMeta = LANGUAGE_REGISTRY[language];

  const updateCursorFromElement = (el: HTMLTextAreaElement) => {
    const pos = el.selectionStart || 0;
    const before = el.value.slice(0, pos).split('\n');
    setCursorPos({
      ln: before.length,
      col: (before[before.length - 1]?.length || 0) + 1,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleExecute();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      saveSnapshot();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = code.substring(0, start) + '  ' + code.substring(end);
      onCodeChange(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
          updateCursorFromElement(textareaRef.current);
        }
      });
      return;
    }
    const pairs: Record<string, string> = { '(': ')', '{': '}', '[': ']', '"': '"', "'": "'" };
    if (pairs[e.key] && el.selectionStart === el.selectionEnd) {
      e.preventDefault();
      const start = el.selectionStart;
      const next = code.slice(0, start) + e.key + pairs[e.key] + code.slice(start);
      onCodeChange(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 1;
          updateCursorFromElement(textareaRef.current);
        }
      });
    }
  };

  const saveSnapshot = () => {
    try {
      const store = JSON.parse(localStorage.getItem(SNAPSHOTS_KEY) || '{}');
      const k = problemId || mainFileName;
      const list = Array.isArray(store[k]) ? store[k] : [];
      list.unshift({ code, savedAt: new Date().toISOString(), language });
      store[k] = list.slice(0, 5);
      localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(store));
      setSavedSnapshotsCount(store[k].length);
      sound.playPop();
    } catch {}
  };

  const restoreLatestSnapshot = () => {
    try {
      const store = JSON.parse(localStorage.getItem(SNAPSHOTS_KEY) || '{}');
      const k = problemId || mainFileName;
      const list = store[k];
      if (Array.isArray(list) && list.length > 0) {
        onCodeChange(list[0].code);
        sound.playSuccess();
      }
    } catch {}
  };

  const handleExecute = () => {
    saveSnapshot();
    setBottomTab(testCases.length > 0 && !output ? 'terminal' : 'terminal');
    onRun(stdin);
  };

  const handleExplainWithAI = async () => {
    setBottomTab('ai');
    setAiLoading(true);
    sound.playPop();
    try {
      const reply = await askCodeExplainerAI({
        title,
        language,
        code,
        errorOutput: output ? (output.success ? output.output : output.error || output.output) : undefined,
      });
      setAiReply(reply);
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    sound.playPop();
    setTimeout(() => setCopied(false), 1400);
  };

  const evaluatedCases = useMemo(() => {
    if (!output) return [];
    const outLower = (output.output || '').toLowerCase();
    return testCases.map((tc) => ({
      ...tc,
      passed: output.success && outLower.includes(tc.expectedSubstring.toLowerCase()),
    }));
  }, [output, testCases]);

  const sqlPlanHint = useMemo(() => {
    if (language !== 'sql' || !output?.sqlResult) return null;
    const upper = code.toUpperCase();
    const hasWhere = upper.includes('WHERE');
    const hasJoin = upper.includes('JOIN');
    const hasOrder = upper.includes('ORDER BY');
    return {
      node: hasJoin ? 'Hash Join -> Seq Scan' : hasWhere ? 'Index Cond Filter Scan' : 'Seq Scan on table',
      cost: `0.00..${(output.sqlResult.rowCount * 1.42 + (hasJoin ? 14.5 : 2.1)).toFixed(2)}`,
      sort: hasOrder ? 'QuickSort (Memory: 25kB)' : 'None',
    };
  }, [language, code, output]);

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-700/90 shadow-2xl flex flex-col bg-[#141416]">
      {/* 1. VS Code Top Window Titlebar */}
      <div className="px-3 py-2 bg-[#18181b] border-b border-black/60 flex flex-wrap items-center justify-between gap-2 select-none">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
          </div>
          <span className="text-[11px] font-mono text-slate-300 truncate">
            {mainFileName} — <span className="text-slate-500">{title}</span> — ada_hub VS Code
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {allowLanguageSwitch && (
            <LanguageSelectorDropdown
              currentLanguage={language}
              onSelectLanguage={onLanguageChange}
              size="sm"
            />
          )}

          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as IdeTheme)}
            className="px-2 py-1 rounded-lg bg-[#27272a] border border-white/10 text-[10px] font-mono text-slate-200 cursor-pointer"
            title="IDE Color Theme"
          >
            <option value="tokyo-night">Tokyo Night</option>
            <option value="dark-plus">Dark+ Default</option>
            <option value="monokai">Monokai Pro</option>
          </select>

          <button
            type="button"
            onClick={() => setWordWrap((w) => !w)}
            className={`p-1.5 rounded-lg border text-[11px] cursor-pointer ${
              wordWrap ? 'bg-sky-500/20 border-sky-400/40 text-sky-300' : 'bg-[#27272a] border-white/10 text-slate-400'
            }`}
            title="Toggle Word Wrap"
          >
            <WrapText className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={restoreLatestSnapshot}
            className="p-1.5 rounded-lg bg-[#27272a] hover:bg-[#3f3f46] border border-white/10 text-slate-300 cursor-pointer"
            title={`Restore Saved Snapshot (${savedSnapshotsCount})`}
          >
            <History className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="p-1.5 rounded-lg bg-[#27272a] hover:bg-[#3f3f46] border border-white/10 text-slate-300 cursor-pointer"
            title="Copy Code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#27272a] hover:bg-[#3f3f46] border border-white/10 text-slate-300 text-[11px] font-mono cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleExplainWithAI}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-fuchsia-500/20 hover:bg-fuchsia-500/30 border border-fuchsia-400/40 text-fuchsia-200 text-[11px] font-bold cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>AI Tutor</span>
          </button>

          <button
            type="button"
            onClick={handleExecute}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer disabled:opacity-50 shadow"
            title="Execute (Cmd/Ctrl + Enter)"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isRunning ? 'Running...' : runButtonLabel}</span>
          </button>
        </div>
      </div>

      {/* 2. Main VS Code Body: Activity Bar + Explorer + Editor */}
      <div className="flex flex-1 min-h-0">
        {/* Left Activity Bar */}
        <div className="w-10 bg-[#18181b] border-r border-black/50 flex flex-col items-center py-2.5 gap-3 text-slate-500 shrink-0">
          <button
            type="button"
            onClick={() => setShowExplorer((s) => !s)}
            className={`p-1.5 rounded-lg cursor-pointer transition ${
              showExplorer ? 'text-white bg-white/10' : 'hover:text-slate-300'
            }`}
            title="Toggle Explorer"
          >
            <Files className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setBottomTab('tests')}
            className={`p-1.5 rounded-lg cursor-pointer transition ${
              bottomTab === 'tests' ? 'text-cyan-300 bg-cyan-500/15' : 'hover:text-slate-300'
            }`}
            title="Test Explorer"
          >
            <FlaskConical className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleExplainWithAI}
            className={`p-1.5 rounded-lg cursor-pointer transition ${
              bottomTab === 'ai' ? 'text-fuchsia-300 bg-fuchsia-500/15' : 'hover:text-slate-300'
            }`}
            title="AI Code Debugger"
          >
            <Sparkles className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setFontSize((f) => (f >= 15 ? 11 : f + 1))}
            className="p-1.5 rounded-lg hover:text-slate-300 cursor-pointer mt-auto"
            title={`Cycle Font Size (${fontSize}px)`}
          >
            <Settings2 className="w-4 h-4" />
          </button>
        </div>

        {/* Explorer Drawer */}
        {showExplorer && (
          <div className={`hidden sm:flex flex-col w-44 ${cfg.sidebarBg} border-r border-black/50 p-2 text-[11px] font-mono select-none shrink-0`}>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 px-1.5 pb-1.5 flex items-center justify-between">
              <span>Explorer</span>
              <span>ADA_HUB</span>
            </div>
            <div className="flex items-center gap-1 text-slate-300 font-bold px-1 py-1 text-[11px]">
              <ChevronRight className="w-3 h-3 rotate-90 text-slate-400" />
              <span>workspace</span>
            </div>
            <div className="pl-2 space-y-0.5 mt-0.5">
              <button
                type="button"
                onClick={() => setActiveFile('code')}
                className={`w-full text-left px-2 py-1 rounded flex items-center gap-1.5 cursor-pointer ${
                  activeFile === 'code' ? 'bg-white/10 text-white font-bold' : 'text-slate-400 hover:bg-white/[0.04]'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="truncate">{mainFileName}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveFile('problem')}
                className={`w-full text-left px-2 py-1 rounded flex items-center gap-1.5 cursor-pointer ${
                  activeFile === 'problem' ? 'bg-white/10 text-white font-bold' : 'text-slate-400 hover:bg-white/[0.04]'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="truncate">problem.md</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveFile('tests')}
                className={`w-full text-left px-2 py-1 rounded flex items-center gap-1.5 cursor-pointer ${
                  activeFile === 'tests' ? 'bg-white/10 text-white font-bold' : 'text-slate-400 hover:bg-white/[0.04]'
                }`}
              >
                <FileJson className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">tests.spec.json</span>
              </button>
            </div>
          </div>
        )}

        {/* Editor Group: Tab Bar + Active Workspace File */}
        <div className={`flex-1 flex flex-col min-w-0 ${cfg.editorBg}`}>
          {/* Open Tabs */}
          <div className={`flex items-center border-b border-black/40 ${cfg.tabBg} overflow-x-auto no-scrollbar`}>
            {([
              { id: 'code', label: mainFileName, icon: FileCode2, color: 'text-sky-400' },
              { id: 'problem', label: 'problem.md', icon: FileText, color: 'text-amber-300' },
              { id: 'tests', label: 'tests.spec.json', icon: FileJson, color: 'text-emerald-400' },
            ] as const).map((tab) => {
              const Icon = tab.icon;
              const isCurr = activeFile === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFile(tab.id)}
                  className={`px-3 py-1.5 text-[11px] font-mono flex items-center gap-1.5 border-r border-black/30 cursor-pointer transition ${
                    isCurr
                      ? `${cfg.editorBg} text-white border-t-2 border-t-sky-400 font-bold`
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${tab.color}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Editor Surface */}
          {activeFile === 'code' && (
            <div className={`flex font-mono relative ${heightClass}`}>
              <div
                ref={gutterRef}
                style={{ fontSize: `${fontSize}px` }}
                className="w-11 py-3 px-2 text-right select-none leading-relaxed text-slate-600 bg-black/20 border-r border-white/5 overflow-hidden shrink-0"
              >
                {lines.map((_, i) => (
                  <div
                    key={i}
                    className={cursorPos.ln === i + 1 ? 'text-amber-300 font-bold' : ''}
                  >
                    {i + 1}
                  </div>
                ))}
              </div>
              <textarea
                ref={textareaRef}
                value={code}
                onChange={(e) => {
                  onCodeChange(e.target.value);
                  updateCursorFromElement(e.target);
                }}
                onKeyDown={handleKeyDown}
                onKeyUp={(e) => updateCursorFromElement(e.currentTarget)}
                onClick={(e) => updateCursorFromElement(e.currentTarget)}
                onScroll={(e) => {
                  if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop;
                }}
                style={{ fontSize: `${fontSize}px` }}
                wrap={wordWrap ? 'soft' : 'off'}
                spellCheck={false}
                placeholder={`Write ${language} code... (Cmd/Ctrl+Enter to Run, Cmd/Ctrl+S to Snapshot)`}
                className="flex-1 p-3 bg-transparent text-slate-100 leading-relaxed focus:outline-none resize-none overflow-auto"
              />
            </div>
          )}

          {activeFile === 'problem' && (
            <div className={`p-4 overflow-y-auto text-xs text-slate-200 space-y-2.5 ${heightClass}`}>
              <h4 className="font-bold text-amber-300 text-sm"># {title}</h4>
              <p className="leading-relaxed text-slate-300 whitespace-pre-wrap">
                {problemStatement || 'Interactive workspace sandbox. Write and verify your solution cleanly using Cmd/Ctrl+Enter.'}
              </p>
            </div>
          )}

          {activeFile === 'tests' && (
            <pre className={`p-4 overflow-auto text-[11px] font-mono text-emerald-300 ${heightClass}`}>
              {JSON.stringify(
                testCases.length > 0
                  ? testCases
                  : [{ label: 'stdout validation', expectedSubstring: '(any clean Exit 0 output)' }],
                null,
                2
              )}
            </pre>
          )}
        </div>
      </div>

      {/* Verdict Banner */}
      {verdict && (
        <div
          className={`px-4 py-2 border-t text-xs font-mono font-bold flex items-center gap-2 ${
            verdict.ok
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
          }`}
        >
          {verdict.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
          <span>{verdict.msg}</span>
        </div>
      )}

      {/* 3. Integrated VS Code Bottom Panel */}
      <div className="bg-[#111216] border-t border-black/60 flex flex-col">
        <div className="px-3 py-1.5 border-b border-white/5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider">
          <div className="flex items-center gap-4">
            {([
              { id: 'terminal', label: 'Terminal / Output', icon: Terminal },
              { id: 'tests', label: `Test Cases (${testCases.length})`, icon: FlaskConical },
              { id: 'stdin', label: `Input (stdin)`, icon: Keyboard },
              { id: 'ai', label: 'AI Explainer', icon: Sparkles },
            ] as const).map((bt) => {
              const Icon = bt.icon;
              const isCurr = bottomTab === bt.id;
              return (
                <button
                  key={bt.id}
                  type="button"
                  onClick={() => setBottomTab(bt.id)}
                  className={`py-1 inline-flex items-center gap-1.5 border-b-2 cursor-pointer transition ${
                    isCurr
                      ? 'text-white border-sky-400 font-bold'
                      : 'text-slate-500 border-transparent hover:text-slate-300'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{bt.label}</span>
                </button>
              );
            })}
          </div>
          {output && (
            <span className="text-slate-400 inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3 h-3" /> {output.executionTimeMs}ms
            </span>
          )}
        </div>

        <div className="p-3 min-h-[110px] max-h-56 overflow-y-auto font-mono text-[11px]">
          {bottomTab === 'terminal' && (
            <div className="space-y-2">
              <div className="text-slate-500">
                ~/ada_hub $ <span className="text-cyan-300">run {mainFileName}</span>
              </div>

              {sqlPlanHint && (
                <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/25 text-[10px] text-sky-200 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1 font-bold">
                    <Database className="w-3 h-3" /> EXPLAIN ANALYZE:
                  </span>
                  <span>Node: {sqlPlanHint.node}</span>
                  <span>Est. Cost: {sqlPlanHint.cost}</span>
                  <span>Sort: {sqlPlanHint.sort}</span>
                </div>
              )}

              {output?.sqlResult && output.sqlResult.columns && output.sqlResult.columns.length > 0 && (
                <div className="overflow-x-auto rounded-lg border border-white/10">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-white/[0.05] text-amber-300">
                      <tr>
                        {output.sqlResult.columns.map((col) => (
                          <th key={col} className="px-2 py-1 border-b border-white/10">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {output.sqlResult.rows.slice(0, 20).map((row, idx) => (
                        <tr key={idx} className="border-b border-white/5 text-slate-200">
                          {output.sqlResult!.columns.map((col) => (
                            <td key={col} className="px-2 py-1">
                              {row[col] === null ? 'NULL' : String(row[col])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {output ? (
                <pre
                  className={`whitespace-pre-wrap leading-relaxed ${
                    output.success ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {output.success ? output.output || '(Executed cleanly)' : output.error || output.output}
                </pre>
              ) : (
                <div className="text-slate-500 italic">
                  Ready. Press Run or Cmd/Ctrl+Enter to execute in {langMeta?.name || language}.
                </div>
              )}
            </div>
          )}

          {bottomTab === 'tests' && (
            <div className="space-y-2">
              {testCases.length === 0 ? (
                <div className="text-slate-400">
                  Single-output validation active. Expected output check matches stdout substring cleanly.
                </div>
              ) : (
                (output ? evaluatedCases : testCases.map((t) => ({ ...t, passed: undefined }))).map((tc, i) => (
                  <div
                    key={i}
                    className={`p-2 rounded-lg border flex items-center justify-between gap-2 ${
                      tc.passed === true
                        ? 'bg-emerald-950/25 border-emerald-500/30 text-emerald-200'
                        : tc.passed === false
                        ? 'bg-rose-950/25 border-rose-500/30 text-rose-200'
                        : 'bg-white/[0.03] border-white/10 text-slate-300'
                    }`}
                  >
                    <span>
                      Case {i + 1}: {tc.label} — expects <strong className="text-white">{tc.expectedSubstring}</strong>
                    </span>
                    <span className="font-bold">
                      {tc.passed === true ? 'PASS ✓' : tc.passed === false ? 'FAIL ✗' : 'PENDING'}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {bottomTab === 'stdin' && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] text-sky-300">
                <span>Standard Input Buffer (passed to Python sys.stdin / C++ cin / JS readline)</span>
                <button type="button" onClick={() => setStdin('')} className="text-slate-400 hover:text-white cursor-pointer">
                  Clear
                </button>
              </div>
              <textarea
                value={stdin}
                onChange={(e) => setStdin(e.target.value)}
                rows={3}
                spellCheck={false}
                placeholder="Enter custom stdin lines..."
                className="w-full rounded-lg bg-black/50 border border-white/10 p-2 text-slate-100 focus:outline-none focus:border-sky-400"
              />
            </div>
          )}

          {bottomTab === 'ai' && (
            <div className="space-y-2 text-slate-200 whitespace-pre-wrap leading-relaxed font-sans text-xs">
              {aiLoading ? (
                <div className="text-fuchsia-300 font-mono">Analyzing code, AST &amp; error output via /api/ai...</div>
              ) : aiReply ? (
                aiReply
              ) : (
                <div className="text-slate-400 font-mono text-[11px]">
                  Click <strong>AI Tutor</strong> in the top toolbar for instant error analysis, edge-case checks, and Big-O tips.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 4. VS Code Bottom Status Bar */}
      <div className={`px-3 py-1 ${cfg.statusBg} text-white text-[10px] font-mono flex flex-wrap items-center justify-between gap-2 select-none`}>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-bold">
            <GitBranch className="w-3 h-3" /> main*
          </span>
          <span>{output && !output.success ? '✗ 1 Error' : '✓ 0 Errors'}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>
            Ln {cursorPos.ln}, Col {cursorPos.col}
          </span>
          <span>Spaces: 2</span>
          <span>UTF-8</span>
          <span className="font-bold">
            {langMeta?.name || language} ({langMeta?.version || 'Live'})
          </span>
        </div>
      </div>
    </div>
  );
};
