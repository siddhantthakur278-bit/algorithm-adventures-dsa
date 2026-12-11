import React, { useState, useEffect } from 'react';
import { useCourse } from '../../context/CourseContext';
import {
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  MessagesSquare,
  Palette,
  Clock,
  CreditCard,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { NotificationBell } from '../common/NotificationBell';
import { LoFiRadioWidget } from '../common/LoFiRadioWidget';
import { HumanAvatar } from '../common/HumanAvatar';
import { getStoredUserProfile } from '../../utils/universalLeaderboardService';
import { GlobalOnboardingModal } from '../common/GlobalOnboardingModal';
import { ThemeSelectorModal } from '../common/ThemeSelectorModal';
import { AuthModal } from '../auth/AuthModal';
import { getStoredAuthSession, AuthSession } from '../../utils/authService';
import {
  QUICK_THEME_DOTS,
  applyTheme,
  getStoredTheme,
  ThemePresetId,
} from '../../utils/themeEngine';
import { sound } from '../../utils/soundEffects';
import { SAGA_CONFIGS, getSagaQuickTabs } from '../../utils/sagaRegistry';

export const TopHeaderBar: React.FC = () => {
  const {
    activeSaga,
    activeSagaSubTab,
    setSagaSubTab,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    setIsMobileSidebarOpen,
    realStreak,
    stats,
  } = useCourse();

  const currentSagaCfg = SAGA_CONFIGS[activeSaga] || SAGA_CONFIGS.dsa;
  const quickTabs = getSagaQuickTabs(activeSaga);

  const [showOnboardingModal, setShowOnboardingModal] = useState<boolean>(false);
  const [showThemeModal, setShowThemeModal] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'email' | 'phone' | 'google' | 'jwt'>('email');
  const [currentSession, setCurrentSession] = useState<AuthSession | null>(getStoredAuthSession);
  const [currentTheme, setCurrentTheme] = useState<ThemePresetId>(() => getStoredTheme());
  const myProfile = getStoredUserProfile();

  useEffect(() => {
    const handleThemeChange = (e: any) => {
      if (e?.detail?.id) setCurrentTheme(e.detail.id);
    };
    const handleOpenAuth = (e: any) => {
      if (e?.detail?.tab) setAuthModalTab(e.detail.tab);
      setShowAuthModal(true);
    };
    const handleSessionChange = (e: any) => {
      setCurrentSession(e?.detail || null);
    };

    window.addEventListener('theme-changed', handleThemeChange);
    window.addEventListener('open-auth-modal', handleOpenAuth);
    window.addEventListener('auth-session-changed', handleSessionChange);

    return () => {
      window.removeEventListener('theme-changed', handleThemeChange);
      window.removeEventListener('open-auth-modal', handleOpenAuth);
      window.removeEventListener('auth-session-changed', handleSessionChange);
    };
  }, []);

  const handleSelectTheme = (id: ThemePresetId) => {
    sound.playPop();
    applyTheme(id);
    setCurrentTheme(id);
  };

  const triggerCommandPalette = () => {
    sound.playPop();
    window.dispatchEvent(new CustomEvent('open-command-palette'));
  };

  // XP Progress Calculation
  const progressPercent = Math.max(15, Math.min(100, Math.round(((stats.xp % 300) / 300) * 100)));

  return (
    <header className="sticky top-0 z-30 h-14 bg-[#0a0b18]/85 backdrop-blur-xl border-b border-white/12 px-3 sm:px-5 flex items-center gap-2.5 sm:gap-3.5 select-none transition-colors shadow-lg overflow-x-clip min-w-0">
      {/* 1. Mobile Menu Trigger */}
      <button
        onClick={() => setIsMobileSidebarOpen(true)}
        className="lg:hidden p-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-white border border-white/15 transition cursor-pointer shrink-0"
        title="Open Navigation Menu"
      >
        <Menu className="w-4 h-4" />
      </button>

      {/* 2. Desktop Sidebar Collapse / Expand Button */}
      <button
        onClick={() => setIsSidebarCollapsed((prev) => !prev)}
        className="hidden lg:flex p-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-400 hover:text-white border border-white/15 transition cursor-pointer shrink-0"
        title={isSidebarCollapsed ? 'Expand Navigation Sidebar' : 'Collapse Navigation Sidebar'}
      >
        {isSidebarCollapsed ? (
          <PanelLeftOpen className="w-4 h-4 text-amber-400" />
        ) : (
          <PanelLeftClose className="w-4 h-4 text-slate-400 hover:text-white" />
        )}
      </button>

      {/* 3. Dynamic Subject-Aware Glossy Brand Logo */}
      <div
        onClick={() => setSagaSubTab(currentSagaCfg.defaultTab)}
        className="logo cursor-pointer shrink-0"
        title={`${currentSagaCfg.brandTitle} — Click to go to ${currentSagaCfg.brandShortTitle} Overview`}
      >
        <b className="logo-badge">{currentSagaCfg.emoji}</b>
        <span className="hidden sm:inline">{currentSagaCfg.brandShortTitle}</span>
      </div>

      {/* 4. Dynamic Subject-Only Segmented Category Tabs Bar */}
      <div className="hidden lg:flex items-center shrink-0 max-w-[46vw] overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-0.5 p-1 rounded-full bg-white/[0.045] border border-white/10 shadow-inner">
          {quickTabs.map((tabItem) => {
            const isActive = activeSagaSubTab === tabItem.id;
            return (
              <button
                key={tabItem.id}
                onClick={() => {
                  sound.playPop();
                  setSagaSubTab(tabItem.id);
                }}
                className={`relative px-2.5 xl:px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isActive ? 'text-white font-bold' : 'text-slate-400 hover:text-slate-100'
                }`}
                title={tabItem.label}
              >
                {isActive && (
                  <motion.span
                    layoutId={`topbar-pill-${activeSaga}`}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full shadow-md"
                    style={{
                      background: 'linear-gradient(135deg, var(--a2, #38BDF8), var(--a, #8B5CF6))',
                      boxShadow: '0 4px 12px color-mix(in srgb, var(--a, #8B5CF6) 45%, transparent), inset 0 1px 0 rgba(255,255,255,0.4)',
                    }}
                  />
                )}
                <span className="relative z-10">{tabItem.shortLabel || tabItem.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="hidden lg:block h-5 w-px bg-white/10 shrink-0" />

      {/* 5. Fluid Flexible Spacer - Guarantees Left and Right NEVER touch or collide */}
      <div className="sp flex-1 min-w-[12px]" />

      {/* 6. Universal Command Palette Trigger (⌘K Search) */}
      <button
        type="button"
        onClick={triggerCommandPalette}
        className="k shrink-0 group"
        title="Search Topics, Quests, Files & Commands (⌘K)"
      >
        <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-400 transition-colors" />
        <span>⌘K Search</span>
      </button>

      {/* 7. Theme Palette Switcher & Modal Trigger */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => {
            sound.playPop();
            setShowThemeModal(true);
          }}
          className="p-1.5 sm:px-2 sm:py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer shrink-0"
          title="Open Theme & Palette Selector"
        >
          <Palette className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden xl:inline text-[11px] font-mono">Theme</span>
        </button>

        <div className="dots hidden lg:flex shrink-0" title="Click dot to switch glossy theme accent">
          {QUICK_THEME_DOTS.map((dot) => (
            <button
              key={dot.id}
              onClick={() => handleSelectTheme(dot.id)}
              style={{ background: dot.color, color: dot.color }}
              className={`theme-dot ${currentTheme === dot.id ? 'active-dot' : ''}`}
              title={dot.label}
              aria-label={dot.label}
            />
          ))}
        </div>
      </div>

      {/* 8. Streak Flame Badge */}
      <div
        className="stat hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-400 font-bold text-xs shrink-0"
        title={`Active Streak: ${realStreak.currentStreak} consecutive days`}
      >
        <span>🔥</span>
        <span className="font-mono">{realStreak.currentStreak} days</span>
      </div>

      {/* 9. Master Clock & Cohort Timeline Quick Toggle */}
      <button
        onClick={() => {
          sound.playPop();
          window.dispatchEvent(new CustomEvent('toggle-master-clock'));
        }}
        className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-300 hover:text-white text-xs font-mono font-semibold transition cursor-pointer shrink-0"
        title="Toggle Master Clock & Cohort Matrix"
      >
        <Clock className="w-3.5 h-3.5 text-sky-400" />
        <span className="hidden xl:inline">Timeline</span>
      </button>

      {/* 10. Animated Shimmering XP Telemetry Bar */}
      <div className="hidden xl:flex items-center gap-2.5 text-xs font-bold font-mono shrink-0 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10">
        <span className="text-[10px] text-amber-300 font-extrabold">Lv.{stats.level}</span>
        <div className="w-20 sys-bar-track" title={`Level ${stats.level} Progress: ${progressPercent}%`}>
          <div
            className="sys-bar-fill"
            style={{
              width: `${progressPercent}%`,
              background: 'linear-gradient(90deg, var(--a2, #38BDF8), var(--a, #8B5CF6))',
            }}
          />
        </div>
        <div className="stat text-white font-bold whitespace-nowrap tabular-nums">
          {stats.xp.toLocaleString()} XP
        </div>
      </div>

      {/* Quick Upgrade / Payment Sandbox Trigger */}
      <button
        onClick={() => {
          sound.playPop();
          window.dispatchEvent(new CustomEvent('open-payment-sandbox'));
        }}
        className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-blue-500/15 to-violet-500/15 hover:from-blue-500/25 hover:to-violet-500/25 border border-blue-400/30 text-blue-200 text-xs font-semibold transition cursor-pointer shrink-0"
        title="Payment Sandbox — Upgrade Plan (Razorpay / PayPal / Stripe)"
      >
        <CreditCard className="w-3.5 h-3.5 text-blue-400" />
        <span className="hidden 2xl:inline">Pro Sandbox</span>
      </button>

      {/* 11. Live Notification Bell */}
      <div className="shrink-0">
        <NotificationBell />
      </div>

      {/* 12. Subject Switcher / Community Quick Pill */}
      {activeSaga !== 'dsa' ? (
        <button
          onClick={() => {
            sound.playPop();
            setSagaSubTab('home', 'dsa');
            window.dispatchEvent(new CustomEvent('open-command-palette'));
          }}
          className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-full border transition cursor-pointer text-xs font-semibold shrink-0 flex items-center gap-1.5 bg-white/[0.06] hover:bg-white/[0.12] text-amber-300 border-amber-400/25"
          title="Jump Across Subjects (⌘K)"
        >
          <span className="text-[11px] font-mono hidden 2xl:inline">{currentSagaCfg.brandBadge}</span>
          <MessagesSquare className="w-3.5 h-3.5 text-amber-400" />
        </button>
      ) : (
        <button
          onClick={() => setSagaSubTab('chat', 'dsa')}
          className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-full border transition cursor-pointer text-xs font-semibold shrink-0 flex items-center gap-1.5 ${
            activeSagaSubTab === 'chat'
              ? 'bg-amber-400 text-slate-950 font-bold border-amber-300 shadow-sm'
              : 'bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 border-white/15'
          }`}
          title="Open Community & Voice Chat Hub"
        >
          <MessagesSquare className={`w-3.5 h-3.5 ${activeSagaSubTab === 'chat' ? 'text-slate-950' : 'text-amber-400'}`} />
          <span className="hidden 2xl:inline">Voice Chat</span>
        </button>
      )}

      {/* 13. LoFi Radio Widget Dropdown Pill */}
      <div className="hidden xl:block shrink-0">
        <LoFiRadioWidget />
      </div>

      {/* 14. Quick JWT / OAuth Authentication & Verification Trigger */}
      <button
        onClick={() => {
          sound.playPop();
          setAuthModalTab(currentSession ? 'jwt' : 'email');
          setShowAuthModal(true);
        }}
        className={`px-2.5 py-1.5 rounded-full border transition cursor-pointer text-xs font-semibold shrink-0 flex items-center gap-1.5 shadow-sm ${
          currentSession
            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25'
            : 'bg-gradient-to-r from-amber-500/20 to-violet-500/20 hover:from-amber-500/30 hover:to-violet-500/30 border-amber-400/30 text-amber-200'
        }`}
        title={
          currentSession
            ? `Signed in as ${currentSession.user.displayName} (${currentSession.user.provider.toUpperCase()} JWT Active) - Click for Security Inspector`
            : 'Sign In / Verify with Google OAuth, Email OTP, or Phone SMS OTP'
        }
      >
        <span className="text-xs">
          {currentSession?.user.provider === 'google' ? '🌐' : currentSession?.user.isPhoneVerified ? '📱' : '🛡️'}
        </span>
        <span className="hidden sm:inline font-mono">
          {currentSession ? 'Verified' : 'Sign In / OTP'}
        </span>
      </button>

      {/* 15. User Human Avatar Button */}
      <button
        onClick={() => setShowOnboardingModal(true)}
        className="p-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs transition cursor-pointer shadow-sm group shrink-0 flex items-center"
        title={`Profile: ${myProfile.displayName} (@${myProfile.handle}) - Click to configure identity`}
      >
        <HumanAvatar
          seed={myProfile.handle}
          name={myProfile.displayName}
          avatarUrl={currentSession?.user.avatarUrl || myProfile.avatarUrl}
          size="xs"
          showStatus={true}
        />
      </button>

      {/* Authentication & JWT/OAuth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialTab={authModalTab}
      />

      {/* Identity & Verification Modal */}
      <GlobalOnboardingModal
        isOpen={showOnboardingModal}
        onClose={() => setShowOnboardingModal(false)}
      />

      {/* Theme & Palette Modal */}
      <ThemeSelectorModal
        isOpen={showThemeModal}
        onClose={() => setShowThemeModal(false)}
      />
    </header>
  );
};

