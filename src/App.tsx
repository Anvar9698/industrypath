import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Briefcase,
  Compass,
  Globe,
  LayoutDashboard,
  LogIn,
  Map as MapIcon,
  Menu,
  MessageSquare,
  Search,
  Telescope,
  UserCircle,
  Users,
  X,
} from 'lucide-react';
import { auth, authFetch, logOut, signInWithGoogle } from './lib/firebase.ts';
import { AiAssistantDrawer } from './components/AiAssistantDrawer.tsx';
import { ConnectionTraceDrawer } from './components/ConnectionTraceDrawer.tsx';
import { GlobalSearchModal } from './components/GlobalSearchModal.tsx';
import { OverviewView, type OverviewPayload } from './views/OverviewView.tsx';
import {
  IndustryIntelligenceView,
  type IndustryPayload,
} from './views/IndustryIntelligenceView.tsx';
import { FutureIntelligenceView, type FuturePayload } from './views/FutureIntelligenceView.tsx';
import { CareersSkillsView } from './views/CareersSkillsView.tsx';
import { CommunitiesView } from './views/CommunitiesView.tsx';
import { PersonalRoadmapView } from './views/PersonalRoadmapView.tsx';
import { ProfileGovernanceView } from './views/ProfileGovernanceView.tsx';
import type { ModuleKey, PersonalRoadmapData, UserProfileData } from './types/intelligence.ts';

interface NavEntry {
  key: ModuleKey;
  label: string;
  helper: string;
  icon: typeof LayoutDashboard;
  group: 'explore' | 'personal';
}

const NAV_ITEMS: NavEntry[] = [
  {
    key: 'overview',
    label: 'Overview',
    helper: 'Unified summary',
    icon: LayoutDashboard,
    group: 'explore',
  },
  {
    key: 'industry',
    label: 'Industry Intelligence',
    helper: 'Signals & landscape',
    icon: Globe,
    group: 'explore',
  },
  {
    key: 'future',
    label: 'Future Intelligence',
    helper: 'Scenarios & shifts',
    icon: Telescope,
    group: 'explore',
  },
  {
    key: 'careers',
    label: 'Careers & Skills',
    helper: '6 Malaysia roles',
    icon: Briefcase,
    group: 'explore',
  },
  {
    key: 'communities',
    label: 'Communities',
    helper: 'Official ecosystems',
    icon: Users,
    group: 'explore',
  },
  {
    key: 'roadmap',
    label: 'My Roadmap',
    helper: 'Plan & milestones',
    icon: MapIcon,
    group: 'personal',
  },
  {
    key: 'profile',
    label: 'Profile & Sources',
    helper: 'Account & trust',
    icon: UserCircle,
    group: 'personal',
  },
];

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleKey>('overview');
  const [detailRoleSlug, setDetailRoleSlug] = useState<string | undefined>(undefined);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [overviewData, setOverviewData] = useState<OverviewPayload | null>(null);
  const [industryData, setIndustryData] = useState<IndustryPayload | null>(null);
  const [futureData, setFutureData] = useState<FuturePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [activeRoadmap, setActiveRoadmap] = useState<PersonalRoadmapData | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [traceSignalSlug, setTraceSignalSlug] = useState<string | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantInitialPrompt, setAssistantInitialPrompt] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(null);

    Promise.all([
      fetch('/api/intelligence/overview').then(async (r) => {
        if (!r.ok) throw new Error('Unable to load overview intelligence.');
        return r.json() as Promise<OverviewPayload>;
      }),
      fetch('/api/intelligence/industry').then(async (r) => {
        if (!r.ok) throw new Error('Unable to load industry intelligence.');
        return r.json() as Promise<IndustryPayload>;
      }),
      fetch('/api/intelligence/future').then(async (r) => {
        if (!r.ok) throw new Error('Unable to load future intelligence.');
        return r.json() as Promise<FuturePayload>;
      }),
    ])
      .then(([ov, ind, fut]) => {
        if (cancelled) return;
        setOverviewData(ov);
        setIndustryData(ind);
        setFutureData(fut);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(
            err instanceof Error ? err.message : 'Unable to connect to IndustryPath API.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (!user) {
        setUserProfile(null);
        return;
      }

      try {
        const [profRes, rmRes] = await Promise.all([
          authFetch('/api/profile'),
          authFetch('/api/roadmap'),
        ]);
        if (profRes.ok) {
          const profData = await profRes.json();
          setUserProfile(profData.profile as UserProfileData);
        }
        if (rmRes.ok) {
          const rmData = await rmRes.json();
          if (rmData.roadmap) {
            setActiveRoadmap(rmData.roadmap as PersonalRoadmapData);
          }
        }
      } catch {
        // Non-blocking sync
      }
    });

    return () => unsub();
  }, []);

  async function handleSignIn() {
    setAuthNotice(null);
    try {
      await signInWithGoogle();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign-in was cancelled or blocked.';
      setAuthNotice(msg);
    }
  }

  async function handleSignOut() {
    await logOut();
    setUserProfile(null);
    setActiveRoadmap(null);
  }

  function navigateModule(module: ModuleKey, roleSlug?: string) {
    setActiveModule(module);
    if (roleSlug) {
      setDetailRoleSlug(roleSlug);
    }
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openAssistantWithPrompt(prompt?: string) {
    if (prompt) {
      setAssistantInitialPrompt(prompt);
    }
    setAssistantOpen(true);
  }

  const activeNavMeta = NAV_ITEMS.find((n) => n.key === activeModule) ?? NAV_ITEMS[0];
  const targetRoleSlug =
    detailRoleSlug ||
    userProfile?.targetOccupationSlug ||
    activeRoadmap?.occupationSlug ||
    'data-analyst';

  const exploreItems = NAV_ITEMS.filter((i) => i.group === 'explore');
  const personalItems = NAV_ITEMS.filter((i) => i.group === 'personal');

  const renderSidebarNav = (isDark: boolean) => (
    <div className="flex-1 px-3 py-5 space-y-6 overflow-y-auto">
      <div className="space-y-1">
        <p
          className={`px-3 pb-1 text-[11px] font-medium ${
            isDark ? 'text-slate-400' : 'text-slate-400'
          }`}
        >
          Intelligence Modules
        </p>
        {exploreItems.map((item) => {
          const Icon = item.icon;
          const active = activeModule === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => navigateModule(item.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-colors whitespace-nowrap ${
                active
                  ? isDark
                    ? 'bg-[#0D6E7A] text-white shadow-xs'
                    : 'bg-[#0D6E7A]/10 text-[#0D6E7A]'
                  : isDark
                    ? 'text-slate-300 hover:text-white hover:bg-white/8'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={active ? 2 : 1.75} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-1 pt-4 border-t border-white/10">
        <p
          className={`px-3 pb-1 text-[11px] font-medium ${
            isDark ? 'text-slate-400' : 'text-slate-400'
          }`}
        >
          Your Workspace
        </p>
        {personalItems.map((item) => {
          const Icon = item.icon;
          const active = activeModule === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => navigateModule(item.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-colors whitespace-nowrap ${
                active
                  ? isDark
                    ? 'bg-[#0D6E7A] text-white shadow-xs'
                    : 'bg-[#0D6E7A]/10 text-[#0D6E7A]'
                  : isDark
                    ? 'text-slate-300 hover:text-white hover:bg-white/8'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={active ? 2 : 1.75} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-slate-900 flex">
      {/* Desktop Deep Architectural Slate Sidebar (264px) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[264px] lg:fixed lg:inset-y-0 bg-[#0F1D2E] text-white z-30">
        <div className="px-6 h-16 flex items-center gap-2.5 border-b border-white/10">
          <div className="w-8 h-8 rounded-lg bg-[#0D6E7A] flex items-center justify-center shrink-0">
            <Compass className="w-4 h-4 text-white" strokeWidth={2.2} />
          </div>
          <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
            IndustryPath
          </span>
        </div>

        <div className="px-6 py-4 border-b border-white/10 space-y-0.5">
          <p className="text-[11px] font-mono text-slate-400">Active Scope</p>
          <p className="text-xs font-semibold text-white">Malaysia · Data & AI</p>
          <p className="text-[11px] text-slate-400">English · Bahasa Melayu planned</p>
        </div>

        <nav aria-label="Primary navigation" className="flex-1 flex flex-col min-h-0">
          {renderSidebarNav(true)}
        </nav>

        <div className="p-4 border-t border-white/10">
          {firebaseUser ? (
            <button
              type="button"
              onClick={() => navigateModule('profile')}
              className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/6 hover:bg-white/12 transition-colors"
            >
              <p className="text-xs font-semibold text-white truncate">
                {userProfile?.displayName || firebaseUser.displayName || 'Signed In'}
              </p>
              <p className="text-[11px] text-slate-400 truncate mt-0.5">{firebaseUser.email}</p>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSignIn}
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-medium text-white bg-white/10 hover:bg-white/16 rounded-xl transition-colors whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In to Save Progress
            </button>
          )}
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[82vw] bg-[#0F1D2E] text-white h-full flex flex-col shadow-2xl">
            <div className="px-5 h-16 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#0D6E7A] flex items-center justify-center">
                  <Compass className="w-4 h-4 text-white" />
                </div>
                <span className="text-base font-bold text-white">IndustryPath</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-lg"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderSidebarNav(true)}
            <div className="p-4 border-t border-white/10">
              {firebaseUser ? (
                <button
                  type="button"
                  onClick={() => navigateModule('profile')}
                  className="w-full text-left px-3 py-2 rounded-xl bg-white/8 text-xs text-white truncate"
                >
                  {firebaseUser.email}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSignIn}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium text-white bg-[#0D6E7A] rounded-xl"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Sign In with Google
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Workspace */}
      <div className="flex-1 lg:pl-[264px] flex flex-col min-w-0">
        {/* Clean Contextual Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 truncate">
              <span className="hidden sm:inline whitespace-nowrap">Malaysia</span>
              <span className="hidden sm:inline text-slate-300">/</span>
              <span className="hidden md:inline whitespace-nowrap">Data & AI</span>
              <span className="hidden md:inline text-slate-300">/</span>
              <span className="font-semibold text-slate-900 truncate">{activeNavMeta.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2.5 px-3.5 py-2 text-xs text-slate-500 bg-[#F1F5F9] hover:bg-slate-200/75 rounded-xl transition-colors whitespace-nowrap shrink-0"
              aria-label="Search across all modules"
            >
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">Search roles, signals, skills...</span>
              <span className="hidden md:inline font-mono text-[10px] text-slate-400">⌘K</span>
            </button>

            <button
              type="button"
              onClick={() => openAssistantWithPrompt()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0D6E7A] hover:bg-[#0A5660] rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Ask AI</span>
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10">
          {authNotice && (
            <div className="mb-6 p-4 border border-amber-200 bg-amber-50 text-xs text-amber-900 rounded-xl flex items-center justify-between gap-4">
              <span>{authNotice}</span>
              <button
                type="button"
                onClick={() => setAuthNotice(null)}
                className="font-medium text-amber-800 hover:underline shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}

          {loading && (
            <div className="space-y-6 animate-pulse">
              <div className="h-72 bg-white border border-slate-200 rounded-2xl" />
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="h-24 bg-white border border-slate-200 rounded-2xl" />
                <div className="h-24 bg-white border border-slate-200 rounded-2xl" />
                <div className="h-24 bg-white border border-slate-200 rounded-2xl" />
                <div className="h-24 bg-white border border-slate-200 rounded-2xl" />
              </div>
              <div className="h-72 bg-white border border-slate-200 rounded-2xl" />
            </div>
          )}

          {loadError && !loading && (
            <div className="surface-card p-10 text-center space-y-3">
              <h2 className="text-base font-semibold text-slate-900">
                Unable to Load Malaysia Data & AI Intelligence
              </h2>
              <p className="text-sm text-slate-600">{loadError}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 text-xs font-medium text-white bg-[#0D6E7A] rounded-xl"
              >
                Retry Loading
              </button>
            </div>
          )}

          {!loading && !loadError && overviewData && industryData && futureData && (
            <>
              {activeModule === 'overview' && (
                <OverviewView
                  data={overviewData}
                  activeRoadmap={activeRoadmap}
                  targetOccupationSlug={targetRoleSlug}
                  onSelectFocusRole={(slug) => setDetailRoleSlug(slug)}
                  onNavigateModule={navigateModule}
                  onOpenTrace={(slug) => setTraceSignalSlug(slug)}
                  onAskAssistant={openAssistantWithPrompt}
                />
              )}

              {activeModule === 'industry' && (
                <IndustryIntelligenceView
                  data={industryData}
                  onOpenTrace={(slug) => setTraceSignalSlug(slug)}
                  onNavigateModule={navigateModule}
                />
              )}

              {activeModule === 'future' && (
                <FutureIntelligenceView
                  data={futureData}
                  onNavigateModule={navigateModule}
                />
              )}

              {activeModule === 'careers' && (
                <CareersSkillsView
                  data={{
                    occupations: overviewData.occupations,
                    signals: overviewData.signals,
                    scenarios: overviewData.scenarios,
                    communities: overviewData.communities,
                  }}
                  initialRoleSlug={detailRoleSlug}
                  onNavigateModule={navigateModule}
                  onOpenTrace={(slug) => setTraceSignalSlug(slug)}
                  onAskAssistant={openAssistantWithPrompt}
                />
              )}

              {activeModule === 'communities' && (
                <CommunitiesView
                  communities={overviewData.communities}
                  occupations={overviewData.occupations}
                />
              )}

              {activeModule === 'roadmap' && (
                <PersonalRoadmapView
                  occupations={overviewData.occupations}
                  communities={overviewData.communities}
                  signals={overviewData.signals}
                  userProfile={userProfile}
                  activeRoadmap={activeRoadmap}
                  initialRoleSlug={detailRoleSlug}
                  isSignedIn={Boolean(firebaseUser)}
                  onSignIn={handleSignIn}
                  onRoadmapUpdated={(rm) => setActiveRoadmap(rm)}
                  onOpenTrace={(slug) => setTraceSignalSlug(slug)}
                />
              )}

              {activeModule === 'profile' && (
                <ProfileGovernanceView
                  userProfile={userProfile}
                  isSignedIn={Boolean(firebaseUser)}
                  occupations={overviewData.occupations}
                  sources={overviewData.sources}
                  onSignIn={handleSignIn}
                  onSignOut={handleSignOut}
                  onProfileSaved={(p) => setUserProfile(p)}
                />
              )}
            </>
          )}
        </main>

        <footer className="border-t border-slate-200/80 bg-white mt-12">
          <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              IndustryPath · Evidence-Based Career & Industry Intelligence for Malaysia (Data & AI)
            </p>
            <button
              type="button"
              onClick={() => navigateModule('profile')}
              className="text-[#0D6E7A] font-medium hover:underline whitespace-nowrap"
            >
              Inspect Source Registry & Governance
            </button>
          </div>
        </footer>
      </div>

      <ConnectionTraceDrawer
        signalSlug={traceSignalSlug}
        onClose={() => setTraceSignalSlug(null)}
        onNavigateModule={navigateModule}
      />

      <AiAssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        activeModule={activeModule}
        targetOccupationSlug={targetRoleSlug}
        isSignedIn={Boolean(firebaseUser)}
        initialPrompt={assistantInitialPrompt}
        onClearInitialPrompt={() => setAssistantInitialPrompt(null)}
        onNavigateModule={(mod) => navigateModule(mod)}
      />

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigateModule={navigateModule}
        onOpenTrace={(slug) => setTraceSignalSlug(slug)}
      />
    </div>
  );
}
