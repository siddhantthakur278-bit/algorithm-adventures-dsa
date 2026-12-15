import React, { useState } from 'react';
import { useCourse } from '../../context/CourseContext';
import { flashcardsData } from '../../data/flashcardsData';
import { Layers, RotateCw, Check, X, Brain, Sparkles } from 'lucide-react';
import { sound } from '../../utils/soundEffects';
import {
  loadFsrsMistakeDeck,
  reviewFsrsMistakeCard,
  FsrsMistakeCard,
} from '../../utils/fsrsMistakeEngine';
import type { FsrsRating } from '../../os/types';

export const PowerCardDeck: React.FC = () => {
  const { addXP } = useCourse();
  const [deckMode, setDeckMode] = useState<'leitner' | 'fsrs'>('leitner');
  const [deck, setDeck] = useState(flashcardsData);
  const [fsrsDeck, setFsrsDeck] = useState<FsrsMistakeCard[]>(() => loadFsrsMistakeDeck());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [boxFilter, setBoxFilter] = useState<number | 'all'>('all');

  const handleReviewFsrs = (cardId: string, rating: FsrsRating) => {
    const next = reviewFsrsMistakeCard(cardId, rating);
    setFsrsDeck(next);
    setIsFlipped(false);
    setCurrentIndex((prev) => (next.length > 0 ? (prev + 1) % next.length : 0));
    if (rating >= 3) {
      sound.playSuccess();
      addXP(20, 'FSRS-5 Mistake Card Mastered');
    } else {
      sound.playPop();
    }
  };

  const filteredDeck = boxFilter === 'all' ? deck : deck.filter(c => c.box === boxFilter);
  const currentCard = filteredDeck[currentIndex] || filteredDeck[0];

  const handleFlip = () => {
    sound.playPop();
    setIsFlipped(!isFlipped);
  };

  const handleReview = (success: boolean) => {
    if (!currentCard) return;

    if (success) {
      sound.playSuccess();
      addXP(15, 'Flashcard mastered');
    } else {
      sound.playError();
    }

    // Update Leitner box: success -> box+1 (max 4), fail -> box 1
    setDeck(prev =>
      prev.map(c => {
        if (c.id === currentCard.id) {
          const newBox = success ? (Math.min(4, c.box + 1) as 1 | 2 | 3 | 4) : 1;
          return { ...c, box: newBox, lastReviewed: new Date().toISOString() };
        }
        return c;
      })
    );

    setIsFlipped(false);
    setCurrentIndex(prev => (prev + 1) % filteredDeck.length);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      {/* Header Banner */}
      <div className="bg-[#0c101d] border-2 border-[#1c243a] rounded-3xl p-6 sm:p-8 shadow-comic-lg bg-halftone">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-2 text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B5CF6] text-white font-bangers text-xs border border-black shadow-comic-sm">
              <Layers className="w-3.5 h-3.5" />
              LEITNER SPACED REPETITION (SRS)
            </span>
            <h1 className="font-bangers text-3xl sm:text-4xl text-white tracking-wide">
              POWER CARDS MEMORY VAULT
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg">
              Cement Big-O bounds, pointer invariants, and DP recurrence formulas into long-term memory.
              Cards you know graduate to Box 4; cards you miss drop back to Box 1 for review.
            </p>
          </div>

          {/* Mode + Leitner Box Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setDeckMode(deckMode === 'fsrs' ? 'leitner' : 'fsrs');
                setCurrentIndex(0);
                setIsFlipped(false);
                sound.playPop();
              }}
              className={`px-3 py-1.5 rounded-xl border-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                deckMode === 'fsrs'
                  ? 'bg-fuchsia-500 text-white border-black shadow-comic-sm'
                  : 'bg-[#13182b] text-fuchsia-300 border-[#222c48] hover:text-white'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              FSRS-5 Mistake Queue ({fsrsDeck.length})
            </button>
            {[1, 2, 3, 4].map(boxNum => {
              const count = deck.filter(c => c.box === boxNum).length;
              return (
                <button
                  key={boxNum}
                  onClick={() => {
                    setBoxFilter(boxFilter === boxNum ? 'all' : boxNum);
                    setCurrentIndex(0);
                    setIsFlipped(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl border-2 text-center transition ${
                    boxFilter === boxNum
                      ? 'bg-[#FBBF24] text-black border-black font-bold shadow-comic-sm'
                      : 'bg-[#13182b] text-slate-300 border-[#222c48] hover:text-white'
                  }`}
                >
                  <span className="text-[10px] block opacity-75">Box {boxNum}</span>
                  <span className="font-bangers text-sm">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3D Flip Card */}
      {deckMode === 'fsrs' ? (
        fsrsDeck.length > 0 ? (() => {
          const currentFsrsCard = fsrsDeck[currentIndex % fsrsDeck.length];
          return (
            <div className="space-y-6">
              <div
                onClick={handleFlip}
                className="cursor-pointer perspective-1000 min-h-[300px] sm:min-h-[340px]"
              >
                <div
                  className={`w-full h-full relative transform-style-3d transition-transform duration-500 rounded-3xl border-2 shadow-comic-lg ${
                    isFlipped ? 'rotate-y-180 bg-[#071c14] border-[#10B981]' : 'bg-[#0f1426] border-fuchsia-500/40'
                  } p-8 flex flex-col justify-between`}
                >
                  {!isFlipped ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-full bg-fuchsia-500 text-white font-bangers text-xs border border-black shadow-comic-sm inline-flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          {currentFsrsCard.subjectId.toUpperCase()} • {currentFsrsCard.topic}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          Stability {currentFsrsCard.stability.toFixed(1)}d • Diff {currentFsrsCard.difficulty.toFixed(1)} • Misses {currentFsrsCard.reviewCount}
                        </span>
                      </div>

                      <div className="py-6">
                        <h3 className="font-bangers text-2xl sm:text-3xl text-white tracking-wide leading-snug">
                          {currentFsrsCard.prompt}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-[#1b233a] text-xs text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <RotateCw className="w-4 h-4 text-fuchsia-400" />
                          Click card to reveal FSRS-5 solution & explanation
                        </span>
                        <span>
                          Mistake {(currentIndex % fsrsDeck.length) + 1} of {fsrsDeck.length}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 rotate-y-180">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-[#10B981] text-black font-bangers text-xs border border-black shadow-comic-sm">
                          FSRS-5 TARGET ANSWER
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          Reps: {currentFsrsCard.reviewCount} • Due: {new Date(currentFsrsCard.nextReviewAt).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="py-4 space-y-3">
                        <p className="text-sm sm:text-base text-emerald-100 font-medium leading-relaxed whitespace-pre-line">
                          {currentFsrsCard.answer}
                        </p>
                      </div>

                      <div className="text-xs text-slate-400 pt-2 border-t border-[#10B981]/30">
                        Rate recall accuracy below to schedule next FSRS-5 interval:
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* FSRS-5 Rating Controls */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {([
                  { rating: 1 as FsrsRating, label: 'Again', sub: 'Forgot', cls: 'bg-[#F43F5E] hover:bg-[#e11d48] text-white' },
                  { rating: 2 as FsrsRating, label: 'Hard', sub: 'Slow recall', cls: 'bg-amber-500 hover:bg-amber-400 text-black' },
                  { rating: 3 as FsrsRating, label: 'Good', sub: 'Recalled (+20 XP)', cls: 'bg-[#38BDF8] hover:bg-sky-400 text-black' },
                  { rating: 4 as FsrsRating, label: 'Easy', sub: 'Instant (+20 XP)', cls: 'bg-[#10B981] hover:bg-[#34D399] text-black' },
                ]).map((opt) => (
                  <button
                    key={opt.rating}
                    onClick={() => handleReviewFsrs(currentFsrsCard.id, opt.rating)}
                    className={`px-4 py-3 rounded-2xl border-2 border-black shadow-comic-sm transition active:translate-y-0.5 text-center ${opt.cls}`}
                  >
                    <div className="font-bangers text-sm tracking-wide">{opt.label}</div>
                    <div className="text-[11px] font-semibold opacity-85">{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          );
        })() : (
          <div className="p-12 text-center space-y-2 bg-[#0c101d] rounded-2xl border-2 border-fuchsia-500/30">
            <p className="text-white font-bangers text-xl tracking-wide">
              Zero Pending Mistakes in FSRS-5 Queue!
            </p>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Whenever you miss a quiz question or fail a coding lab check in Core CS Subjects, an FSRS-5 adaptive flashcard is automatically added here.
            </p>
          </div>
        )
      ) : currentCard ? (
        <div className="space-y-6">
          <div
            onClick={handleFlip}
            className="cursor-pointer perspective-1000 min-h-[300px] sm:min-h-[340px]"
          >
            <div
              className={`w-full h-full relative transform-style-3d transition-transform duration-500 rounded-3xl border-2 border-[#1c243a] shadow-comic-lg ${
                isFlipped ? 'rotate-y-180 bg-[#071c14] border-[#10B981]' : 'bg-[#0f1426]'
              } p-8 flex flex-col justify-between`}
            >
              {!isFlipped ? (
                /* FRONT */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#38BDF8] text-black font-bangers text-xs border border-black shadow-comic-sm">
                      {currentCard.topic}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">Box {currentCard.box} / 4</span>
                  </div>

                  <div className="py-6">
                    <h3 className="font-bangers text-2xl sm:text-3xl text-white tracking-wide leading-snug">
                      {currentCard.question}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#1b233a] text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <RotateCw className="w-4 h-4 text-[#FBBF24]" />
                      Click card to flip and verify answer
                    </span>
                    <span>
                      Card {currentIndex + 1} of {filteredDeck.length}
                    </span>
                  </div>
                </div>
              ) : (
                /* BACK */
                <div className="space-y-4 rotate-y-180">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#10B981] text-black font-bangers text-xs border border-black shadow-comic-sm">
                      ANSWER VERIFIED
                    </span>
                    <span className="text-xs text-slate-400 font-mono">Box {currentCard.box} / 4</span>
                  </div>

                  <div className="py-4 space-y-3">
                    <p className="text-sm sm:text-base text-emerald-100 font-medium leading-relaxed whitespace-pre-line">
                      {currentCard.answer}
                    </p>
                    {currentCard.codeSnippet && (
                      <div className="p-3 bg-[#060810] rounded-xl border border-[#10B981]/40 font-mono text-xs text-[#34D399]">
                        <pre>{currentCard.codeSnippet}</pre>
                      </div>
                    )}
                  </div>

                  <div className="text-xs text-slate-400 pt-2 border-t border-[#10B981]/30">
                    Did you recall this correctly? Rate below!
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons: Pass or Miss */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => handleReview(false)}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#F43F5E] hover:bg-[#e11d48] text-white font-bangers text-sm border-2 border-black shadow-comic-sm transition active:translate-y-0.5"
            >
              <X className="w-4 h-4" />
              Forgot / Again (Reset to Box 1)
            </button>
            <button
              onClick={() => handleReview(true)}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#10B981] hover:bg-[#34D399] text-black font-bangers text-sm border-2 border-black shadow-comic-sm transition active:translate-y-0.5"
            >
              <Check className="w-4 h-4" />
              Recalled Perfect! (+15 XP)
            </button>
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-slate-400 bg-[#0c101d] rounded-2xl border-2 border-[#1c243a]">
          No cards in this filter! Click another box or reset to all.
        </div>
      )}
    </div>
  );
};
