import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCourse } from '../../context/CourseContext';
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
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Shield,
  Volume2,
  VolumeX,
  Radio,
  SlidersHorizontal,
  Flame,
  Search,
  ExternalLink,
  Command,
  LayoutGrid,
  Columns2,
  MessagesSquare,
  Palette,
  Target,
  LayoutDashboard,
  CreditCard,
} from 'lucide-react';
import { FlameIcon } from '../common/Icons';
import { LoFiRadioWidget } from '../common/LoFiRadioWidget';
import { AchievementsModal } from '../achievements/AchievementsModal';
import { GlobalOnboardingModal } from '../common/GlobalOnboardingModal';
import { ThemeSelectorModal } from '../common/ThemeSelectorModal';
import { AuthModal } from '../auth/AuthModal';
import { PaymentSandboxModal } from '../payments/PaymentSandboxModal';
import { getCurrentPlan } from '../../utils/paymentService';
import { getStoredAuthSession, AuthSession } from '../../utils/authService';
import { HumanAvatar } from '../common/HumanAvatar';
import { getStoredUserProfile } from '../../utils/universalLeaderboardService';
import { sound } from '../../utils/soundEffects';
import { SAGA_CONFIGS, ALL_SAGA_LIST, SagaNavGroup } from '../../utils/sagaRegistry';

export const VerticalSidebar: React.FC = () => {
  const {
    activeSagaSubTab,
    setSagaSubTab,
    activeSaga,
    setActiveSaga,
    stats,
    realStreak,
    dailyTargetStatus,
    useShield,
    soundEnabled,
    toggleSound,
    layoutMode,
    setLayoutMode,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
  } = useCourse();

  const [showAchievementsModal, setShowAchievementsModal] = useState(false);
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [currentSession, setCurrentSession] = useState<AuthSession | null>(getStoredAuthSession);
  const [showThemeModal, setShowThemeModal] = useState(false);
  const [showSagaDropdown, setShowSagaDropdown] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const myProfile = getStoredUserProfile();
  const activePlan = getCurrentPlan();

  const currentSagaObj = SAGA_CONFIGS[activeSaga] || SAGA_CONFIGS.dsa;

  // Resolve ONLY the selected subject's categories and inject live counters where relevant
  const navGroups: SagaNavGroup[] = currentSagaObj.navGroups.map((grp) => ({
    label: grp.label,
    items: grp.items.map((item) => {
      if (activeSaga === 'dsa') {
        if (item.id === 'bughunt') return { ...item, badge: `${stats.bugHuntDefeated.length}/5` };
        if (item.id === 'blitz') return { ...item, badge: `High ${stats.blitzHighScore}` };
        if (item.id === 'boss') return { ...item, badge: stats.bossBeaten ? 'Vanquished' : 'Ready' };
        if (item.id === 'inventory') return { ...item, badge: `${stats.inventory.length}` };
      }
      return item;
    }),
  }));

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Vertical Sidebar Panel */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 bg-[#07090e] border-r border-slate-800/80 flex flex-col transition-all duration-300 ease-in-out select-none shadow-2xl ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isSidebarCollapsed ? 'w-[72px]' : 'w-64'}`}
      >
        {/* Dynamic Brand Insignia & Panel Header */}
        <div className="h-16 px-3.5 border-b border-slate-800/80 flex items-center justify-between gap-2 bg-[#090d16]">
          <div
            className="flex items-center gap-2.5 overflow-hidden cursor-pointer"
            onClick={() => setSagaSubTab(currentSagaObj.defaultTab)}
            title={currentSagaObj.brandTitle}
          >
            <b className="logo-badge shrink-0">
              {currentSagaObj.emoji}
            </b>
            {!isSidebarCollapsed && (
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h1 className="font-extrabold text-xs sm:text-sm tracking-tight truncate uppercase bg-gradient-to-r from-white to-[var(--a2,#38BDF8)] bg-clip-text text-transparent">
                    {currentSagaObj.brandShortTitle}
                  </h1>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono text-slate-400 tracking-wider truncate">
                    {currentSagaObj.brandBadge} Active
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Collapse/Expand Toggle Button (Desktop) */}
          <button
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            className="hidden lg:flex w-7 h-7 rounded-lg items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800/80 transition cursor-pointer shrink-0"
            title={isSidebarCollapsed ? 'Expand Sidebar (Ctrl+B)' : 'Collapse Sidebar (Ctrl+B)'}
          >
            {isSidebarCollapsed ? (
              <PanelLeftOpen className="w-4 h-4 text-amber-400" />
            ) : (
              <PanelLeftClose className="w-4 h-4 text-slate-400 hover:text-amber-400" />
            )}
          </button>
        </div>

        {/* Saga Switcher Pill / Accordion */}
        <div className="p-2 border-b border-slate-800/80 bg-[#080b12]">
          <div className="relative">
            <button
              onClick={() => setShowSagaDropdown((prev) => !prev)}
              className={`w-full flex items-center gap-2 p-2 rounded-xl border transition cursor-pointer text-left ${
                isSidebarCollapsed ? 'justify-center px-0' : 'justify-between'
              } ${
                showSagaDropdown
                  ? 'bg-slate-800/90 border-amber-400/50'
                  : 'bg-[#0d121f] hover:bg-slate-800/60 border-slate-800'
              }`}
              title={`Active Subject: ${currentSagaObj.selectorLabel}`}
            >
              <div className="flex items-center gap-2 truncate">
                <div className={`p-1 rounded-lg ${currentSagaObj.bgClass} ${currentSagaObj.colorClass} shrink-0`}>
                  <currentSagaObj.icon className="w-4 h-4" />
                </div>
                {!isSidebarCollapsed && (
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-white truncate leading-tight">
                      {currentSagaObj.selectorLabel}
                    </div>
                    <div className="text-[9px] text-amber-400 font-mono uppercase tracking-wider">
                      {currentSagaObj.selectorBadge} Active
                    </div>
                  </div>
                )}
              </div>
              {!isSidebarCollapsed && (
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                    showSagaDropdown ? 'rotate-180 text-amber-400' : ''
                  }`}
                />
              )}
            </button>

            {/* Saga Dropdown Menu */}
            {showSagaDropdown && (
              <div
                className={`absolute z-50 mt-1 bg-[#0b0f1a] border border-slate-700/80 rounded-xl shadow-2xl p-1.5 space-y-1 max-h-[65vh] overflow-y-auto custom-scrollbar ${
                  isSidebarCollapsed ? 'left-full ml-2 w-64 top-0' : 'left-0 right-0 top-full'
                }`}
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
                  Switch Subject / Saga
                </div>
                {ALL_SAGA_LIST.map((saga) => {
                  const Icon = saga.icon;
                  const isCurrent = saga.id === activeSaga;
                  return (
                    <button
                      key={saga.id}
                      onClick={() => {
                        sound.playPop();
                        setActiveSaga(saga.id);
                        setShowSagaDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer text-left ${
                        isCurrent
                          ? 'bg-amber-400 text-slate-950 font-bold shadow-sm'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <Icon className={`w-3.5 h-3.5 ${isCurrent ? 'text-slate-950' : saga.colorClass}`} />
                        <span className="truncate">{saga.selectorLabel}</span>
                      </div>
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                          isCurrent ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {saga.selectorBadge}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Search Quick Filter (When Expanded) */}
        {!isSidebarCollapsed && (
          <div className="px-3 pt-2.5 pb-1">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder={`Filter ${currentSagaObj.brandShortTitle} tabs...`}
                className="w-full bg-[#0b0f19] text-xs text-slate-200 placeholder-slate-500 pl-8 pr-2 py-1.5 rounded-lg border border-slate-800/80 focus:outline-none focus:border-amber-400 transition"
              />
              {searchFilter && (
                <button
                  onClick={() => setSearchFilter('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        )}

        {/* Vertical Navigation Scrollable Area */}
        <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-4 no-scrollbar">
          {navGroups.map((group, gIdx) => {
            const filteredItems = group.items.filter((item) =>
              item.label.toLowerCase().includes(searchFilter.toLowerCase())
            );

            if (filteredItems.length === 0) return null;

            return (
              <div key={gIdx} className="space-y-1">
                {!isSidebarCollapsed && (
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider px-2 py-1">
                    {group.label}
                  </div>
                )}
                <div className="space-y-0.5">
                  {filteredItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSagaSubTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          sound.playPop();
                          setSagaSubTab(item.id);
                          setIsMobileSidebarOpen(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer group relative ${
                          isActive
                            ? 'bg-amber-400/15 text-amber-300 font-bold border border-amber-400/40 shadow-sm'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
                        } ${isSidebarCollapsed ? 'justify-center px-0' : ''}`}
                        title={isSidebarCollapsed ? `${item.label} ${item.badge ? `(${item.badge})` : ''}` : undefined}
                      >
                        {/* Animated active vertical accent bar */}
                        {isActive && (
                          <motion.span
                            layoutId="sidebar-active-indicator"
                            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                            className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-gradient-to-b from-amber-300 to-orange-500 rounded-r-full shadow-[0_0_10px_rgba(245,158,11,0.7)]"
                          />
                        )}

                        <Icon
                          className={`w-4 h-4 shrink-0 transition-colors ${
                            isActive
                              ? 'text-amber-400'
                              : item.highlight
                              ? 'text-cyan-400 group-hover:text-cyan-300'
                              : 'text-slate-400 group-hover:text-white'
                          }`}
                        />

                        {!isSidebarCollapsed && (
                          <div className="flex-1 flex items-center justify-between gap-1.5 overflow-hidden text-left">
                            <span className="truncate">{item.label}</span>
                            {item.badge && (
                              <span
                                className={`text-[9px] font-bold px-1.5 py-0.2 rounded border uppercase tracking-wider shrink-0 transition ${
                                  isActive
                                    ? 'bg-amber-400 text-slate-950 border-amber-400'
                                    : item.highlight
                                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30 font-semibold'
                                    : 'bg-slate-900 text-slate-400 border-slate-800'
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Bottom Executive Dock: Stats, Streak, Shields & Layout Switcher */}
        <div className="p-2.5 border-t border-slate-800/80 bg-[#080b13] space-y-2">
          {/* User Adventurer Identity Human Avatar Card */}
          <div
            onClick={() => setShowOnboardingModal(true)}
            className={`p-2 rounded-xl bg-[#0d121f] hover:bg-[#131b2e] border border-slate-800 transition cursor-pointer flex items-center gap-2.5 group ${
              isSidebarCollapsed ? 'justify-center p-1.5' : ''
            }`}
            title={`Adventurer: ${myProfile.displayName} (@${myProfile.handle}) - Click to edit profile`}
          >
            <HumanAvatar
              seed={myProfile.handle}
              name={myProfile.displayName}
              avatarUrl={myProfile.avatarUrl}
              size={isSidebarCollapsed ? 'xs' : 'sm'}
              showStatus={true}
            />
            {!isSidebarCollapsed && (
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-xs font-bold text-white group-hover:text-amber-300 transition truncate flex items-center justify-between">
                  <span className="truncate">{myProfile.displayName}</span>
                  <span className="text-[9px] font-mono text-amber-400 bg-amber-400/15 px-1.5 py-0.2 rounded tabular-nums">
                    Lv.{stats.level}
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-400 truncate flex items-center justify-between">
                  <span>@{myProfile.handle}</span>
                  <span className="text-[9px] text-cyan-300 tabular-nums">{stats.xp.toLocaleString()} XP</span>
                </div>
                <div className="sys-bar-track !h-1">
                  <div
                    className="sys-bar-fill"
                    style={{
                      width: `${Math.max(8, Math.min(100, Math.round(((stats.xp % 300) / 300) * 100)))}%`,
                      background: 'linear-gradient(90deg, #38BDF8, #F59E0B)',
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Streak & Shields Compact Bar */}
          <div
            className={`flex items-center gap-1.5 bg-[#0d121f] p-1.5 rounded-xl border border-slate-800/90 ${
              isSidebarCollapsed ? 'flex-col justify-center' : 'justify-between'
            }`}
          >
            {/* Streak flame */}
            <div
              className="flex items-center gap-1.5 text-xs font-bold text-amber-300 cursor-pointer"
              title="Real Streak Calculation status"
            >
              <div className="animate-flame">
                <FlameIcon className="w-3.5 h-3.5 text-amber-400" />
              </div>
              {!isSidebarCollapsed && (
                <span>
                  {realStreak.currentStreak}d Streak{' '}
                  <span className="text-[9px] text-slate-400 font-mono">
                    ({dailyTargetStatus.isTargetComplete ? 'Done' : 'Pending'})
                  </span>
                </span>
              )}
            </div>

            {/* Shield button */}
            <button
              onClick={useShield}
              disabled={stats.shieldCount <= 0}
              className="flex items-center gap-1 text-[11px] font-bold text-sky-300 hover:text-white transition disabled:opacity-40 cursor-pointer"
              title={`${stats.shieldCount} Streak Freeze Shields Available`}
            >
              <Shield className="w-3.5 h-3.5 text-sky-400" />
              <span>{stats.shieldCount}</span>
            </button>
          </div>

          {/* Quick Action Dock Buttons — Crisp Zero-Overflow Grid */}
          <div className={isSidebarCollapsed ? 'flex flex-col gap-1' : 'space-y-1.5'}>
            <div className={isSidebarCollapsed ? 'flex flex-col gap-1' : 'grid grid-cols-2 gap-1.5'}>
              {/* Auth & Verification Modal Trigger */}
              <button
                onClick={() => {
                  sound.playPop();
                  setShowAuthModal(true);
                }}
                className={`p-1.5 rounded-lg border transition cursor-pointer flex items-center justify-center min-w-0 ${
                  currentSession
                    ? 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                    : 'bg-gradient-to-r from-amber-500/15 to-violet-500/15 hover:from-amber-500/25 hover:to-violet-500/25 text-amber-300 border-amber-400/30'
                } ${isSidebarCollapsed ? 'w-full' : 'gap-1 text-[10px] font-semibold'}`}
                title="Authentication & JWT Security: Google OAuth, Email OTP & Phone SMS OTP"
              >
                <Shield className="w-3.5 h-3.5 shrink-0" />
                {!isSidebarCollapsed && (
                  <span className="truncate">{currentSession ? 'Verified' : 'Auth / OTP'}</span>
                )}
              </button>

              {/* 💳 Payment Sandbox & Subscription Plans Button */}
              <button
                onClick={() => {
                  sound.playPop();
                  setShowPaymentModal(true);
                }}
                className={`p-1.5 rounded-lg border transition cursor-pointer flex items-center justify-center min-w-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 hover:from-blue-500/20 hover:to-purple-500/20 text-blue-300 border-blue-400/30 ${
                  isSidebarCollapsed ? 'w-full' : 'gap-1 text-[10px] font-semibold'
                }`}
                title="Payment Sandbox — Upgrade Plan (Razorpay / PayPal / Stripe)"
              >
                <CreditCard className="w-3.5 h-3.5 shrink-0 text-blue-400" />
                {!isSidebarCollapsed && (
                  <span className="truncate">{activePlan.id !== 'free' ? `${activePlan.badge} ${activePlan.name}` : 'Upgrade'}</span>
                )}
              </button>
            </div>

            <div className={isSidebarCollapsed ? 'flex flex-col gap-1' : 'grid grid-cols-4 gap-1'}>
              {/* Identity & Gmail Verification Modal Trigger */}
              <button
                onClick={() => setShowOnboardingModal(true)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-sky-400 border border-slate-800 transition cursor-pointer flex items-center justify-center"
                title="Configure Universal Handle, Gmail OTP & Daily Schedule"
              >
                <Globe className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              </button>

              {/* Achievements Modal Trigger */}
              <button
                onClick={() => setShowAchievementsModal(true)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-800 transition cursor-pointer flex items-center justify-center gap-0.5 text-[10px] font-bold"
                title="Achievements & Trophies Vault"
              >
                <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                {!isSidebarCollapsed && <span>{stats.badges.length}</span>}
              </button>

              {/* Theme Selector Modal Trigger */}
              <button
                onClick={() => setShowThemeModal(true)}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-400 hover:text-white border border-slate-800 transition cursor-pointer flex items-center justify-center"
                title="Change Theme & Color Palette"
              >
                <Palette className="w-3.5 h-3.5 text-amber-400" />
              </button>

              {/* Sound Toggle */}
              <button
                onClick={toggleSound}
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition cursor-pointer flex items-center justify-center"
                title={soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                )}
              </button>
            </div>
          </div>

          {/* Layout Orientation Switcher: Vertical Panel ⇄ Top Bar */}
          <button
            onClick={() => setLayoutMode(layoutMode === 'vertical-panel' ? 'top-bar' : 'vertical-panel')}
            className={`w-full flex items-center gap-1.5 p-1.5 rounded-xl border transition cursor-pointer text-left ${
              isSidebarCollapsed ? 'justify-center' : 'justify-between'
            } ${
              layoutMode === 'vertical-panel'
                ? 'bg-amber-400/10 text-amber-300 border-amber-400/30'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
            title="Toggle between Vertical Panel Layout (Sidebar) and Classic Top Bar Layout"
          >
            <div className="flex items-center gap-1.5">
              <Columns2 className="w-3.5 h-3.5 text-amber-400" />
              {!isSidebarCollapsed && (
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  Vertical Panel Way
                </span>
              )}
            </div>
            {!isSidebarCollapsed && (
              <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-amber-400 text-slate-950 font-black">
                ACTIVE
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* Achievements Modal */}
      <AchievementsModal
        isOpen={showAchievementsModal}
        onClose={() => setShowAchievementsModal(false)}
      />

      {/* Identity & Verification Modal */}
      <GlobalOnboardingModal
        isOpen={showOnboardingModal}
        onClose={() => setShowOnboardingModal(false)}
      />

      {/* Authentication & JWT/OAuth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />

      {/* 💳 Payment Sandbox Modal (Razorpay / PayPal / Stripe) */}
      <PaymentSandboxModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
      />

      {/* Theme & Palette Modal */}
      <ThemeSelectorModal
        isOpen={showThemeModal}
        onClose={() => setShowThemeModal(false)}
      />
    </>
  );
};
