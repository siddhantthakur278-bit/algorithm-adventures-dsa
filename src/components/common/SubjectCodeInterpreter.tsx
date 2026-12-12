import React, { useState, useRef } from 'react';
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
} from 'lucide-react';
import { SupportedLanguage } from '../../utils/languageTemplates';
import { LanguageSelectorDropdown } from './LanguageSelectorDropdown';
import { CodeExecutionOutcome } from '../../utils/universalCodeRunner';
import { sound } from '../../utils/soundEffects';

interface SubjectCodeInterpreterProps {
  title?: string;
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
}

export const SubjectCodeInterpreter: React.FC<SubjectCodeInterpreterProps> = ({
  title = 'Interactive Coding Interpreter',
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
  heightClass = 'h-60',
}) => {
  const [showStdin, setShowStdin] = useState(false);
  const [stdin, setStdin] = useState('');
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const lines = (code || '').split('\n');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun(stdin);
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const next = code.substring(0, start) + '  ' + code.substring(end);
      onCodeChange(next);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    sound.playPop();
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="sys-panel rounded-2xl overflow-hidden flex flex-col border border-white/10">
      {/* Toolbar Header */}
      <div className="px-4 py-2.5 bg-white/[0.03] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-xs font-extrabold text-white truncate">{title}</span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 uppercase">
            {language}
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

          <button
            type="button"
            onClick={() => {
              sound.playPop();
              setShowStdin((s) => !s);
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-mono border transition cursor-pointer ${
              showStdin || stdin.trim().length > 0
                ? 'bg-sky-500/15 border-sky-400/40 text-sky-300'
                : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]'
            }`}
            title="Toggle Custom Stdin Input"
          >
            <Keyboard className="w-3 h-3" />
            <span>stdin</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10 text-[11px] cursor-pointer"
            title="Copy Code"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          </button>

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10 text-[11px] cursor-pointer"
              title="Reset Template"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onRun(stdin)}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer disabled:opacity-50 shadow-md"
            title="Run Code (Ctrl/Cmd + Enter)"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isRunning ? 'Running...' : runButtonLabel}</span>
          </button>
        </div>
      </div>

      {/* Line-Numbered Editor Frame */}
      <div className={`flex bg-[#060913] font-mono text-xs relative ${heightClass}`}>
        <div
          ref={gutterRef}
          className="w-10 py-3 px-2 text-right select-none text-[11px] leading-relaxed text-slate-600 bg-black/30 border-r border-white/5 overflow-hidden shrink-0"
        >
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={(e) => {
            if (gutterRef.current) {
              gutterRef.current.scrollTop = e.currentTarget.scrollTop;
            }
          }}
          spellCheck={false}
          placeholder={`Write ${language} code here... (Press Tab to indent, Cmd/Ctrl+Enter to run)`}
          className="flex-1 p-3 bg-transparent text-slate-100 leading-relaxed focus:outline-none resize-none overflow-y-auto"
        />
      </div>

      {/* Optional Custom Stdin Box */}
      {showStdin && (
        <div className="px-4 py-2.5 bg-[#090d1a] border-t border-white/10 space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono text-sky-300 uppercase tracking-wider">
            <span>Standard Input (stdin)</span>
            <button
              type="button"
              onClick={() => setStdin('')}
              className="text-slate-400 hover:text-white cursor-pointer"
            >
              Clear
            </button>
          </div>
          <textarea
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            rows={2}
            spellCheck={false}
            placeholder="Enter stdin lines passed to input() / cin / Scanner / readline()..."
            className="w-full rounded-xl bg-black/50 border border-white/10 p-2 font-mono text-[11px] text-slate-200 focus:outline-none focus:border-sky-400 resize-y"
          />
        </div>
      )}

      {/* Automated Check Verdict */}
      {verdict && (
        <div
          className={`px-4 py-2.5 border-t text-xs font-semibold flex items-center gap-2 ${
            verdict.ok
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
          }`}
        >
          {verdict.ok ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{verdict.msg}</span>
        </div>
      )}

      {/* Console / SQL Table Output */}
      {output && (
        <div className="bg-[#050810] border-t border-white/10 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className={output.success ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
              {output.success ? '● Output (Exit 0)' : '● Execution Failed'}
            </span>
            <span className="text-slate-400 inline-flex items-center gap-1 tabular-nums">
              <Clock className="w-3 h-3" /> {output.executionTimeMs}ms
            </span>
          </div>

          {output.sqlResult && output.sqlResult.columns && output.sqlResult.columns.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-white/10 max-h-44">
              <table className="w-full text-left border-collapse font-mono text-[11px]">
                <thead className="bg-white/[0.05] text-amber-300">
                  <tr>
                    {output.sqlResult.columns.map((col) => (
                      <th key={col} className="px-2.5 py-1.5 border-b border-white/10">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {output.sqlResult.rows.slice(0, 25).map((row, idx) => (
                    <tr key={idx} className="border-b border-white/5 text-slate-200 hover:bg-white/[0.02]">
                      {output.sqlResult!.columns.map((col) => (
                        <td key={col} className="px-2.5 py-1">
                          {row[col] === null ? 'NULL' : String(row[col])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <pre
            className={`p-2.5 rounded-xl border font-mono text-[11px] whitespace-pre-wrap max-h-40 overflow-y-auto ${
              output.success
                ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-200'
                : 'bg-rose-950/25 border-rose-500/30 text-rose-300'
            }`}
          >
            {output.success ? output.output || '(Executed cleanly)' : output.error || output.output}
          </pre>
        </div>
      )}
    </div>
  );
};
