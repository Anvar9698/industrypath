import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  GitBranch,
  Loader2,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { authFetch, optionalAuthFetch } from '../lib/firebase.ts';
import type {
  CommunityItem,
  IndustrySignalItem,
  OccupationItem,
  PersonalRoadmapData,
  UserProfileData,
} from '../types/intelligence.ts';

interface PersonalRoadmapViewProps {
  occupations: OccupationItem[];
  communities: CommunityItem[];
  signals: IndustrySignalItem[];
  userProfile: UserProfileData | null;
  activeRoadmap: PersonalRoadmapData | null;
  initialRoleSlug?: string;
  isSignedIn: boolean;
  onSignIn: () => void;
  onRoadmapUpdated: (roadmap: PersonalRoadmapData) => void;
  onOpenTrace: (signalSlug: string) => void;
}

const EDUCATION_LEVELS = [
  'School Leaver / Pre-University (STPM / Matriculation / Foundation)',
  'Undergraduate Student (Year 1/2)',
  'Undergraduate Student (Year 3/4)',
  'Fresh Graduate (0–1 Year)',
  'Early-Career Professional (1–3 Years)',
  'Career Transitioner (Non-Tech Background)',
];

const EXPERIENCE_LEVELS = [
  'No prior data/coding experience yet',
  'Academic coursework & university assignments only',
  'Personal portfolio projects or hackathons',
  'Data/tech internship completed in Malaysia',
  '1–2 years working experience in adjacent role (Finance/Ops/IT)',
];

const LEARNING_APPROACHES = [
  'Hands-on projects combined with structured courses',
  'Project-first building with Malaysian open datasets',
  'Structured certification & documentation pathway',
  'Community peer learning & collaborative workshops',
];

const COMMON_SKILL_OPTIONS = [
  'Excel / Spreadsheets',
  'SQL (Basic)',
  'SQL (Intermediate)',
  'Python',
  'Power BI',
  'Tableau',
  'Statistics & Probability',
  'Git & GitHub',
  'Machine Learning (scikit-learn)',
  'Cloud Basics (AWS/GCP/Azure)',
  'Docker / APIs',
  'Data Governance / PDPA Awareness',
];

const QUICK_START_PRESETS = [
  {
    label: 'Final-Year Student → Data Analyst',
    educationLevel: EDUCATION_LEVELS[2],
    targetOccupationSlug: 'data-analyst',
    existingSkills: ['Excel / Spreadsheets', 'SQL (Basic)', 'Statistics & Probability'],
    currentExperience: EXPERIENCE_LEVELS[1],
    careerObjective: 'Land a Data Analyst internship or graduate role in Klang Valley within 6 months',
    weeklyHours: 12,
    learningApproach: LEARNING_APPROACHES[0],
  },
  {
    label: 'CS Graduate → AI Engineer',
    educationLevel: EDUCATION_LEVELS[3],
    targetOccupationSlug: 'ai-engineer',
    existingSkills: ['Python', 'Git & GitHub', 'SQL (Intermediate)', 'Docker / APIs'],
    currentExperience: EXPERIENCE_LEVELS[2],
    careerObjective: 'Ship evaluated RAG & applied AI portfolio projects for Malaysian tech employers',
    weeklyHours: 16,
    learningApproach: LEARNING_APPROACHES[1],
  },
  {
    label: 'Business Grad → BI Analyst',
    educationLevel: EDUCATION_LEVELS[3],
    targetOccupationSlug: 'bi-analyst',
    existingSkills: ['Excel / Spreadsheets', 'Power BI'],
    currentExperience: EXPERIENCE_LEVELS[4],
    careerObjective: 'Transition into a governed Power BI & analytics role in Malaysian banking or MNCs',
    weeklyHours: 10,
    learningApproach: LEARNING_APPROACHES[0],
  },
];

export function PersonalRoadmapView({
  occupations,
  communities,
  signals,
  userProfile,
  activeRoadmap,
  initialRoleSlug,
  isSignedIn,
  onSignIn,
  onRoadmapUpdated,
  onOpenTrace,
}: PersonalRoadmapViewProps) {
  const [showBuilder, setShowBuilder] = useState(!activeRoadmap);
  const [educationLevel, setEducationLevel] = useState(
    userProfile?.educationLevel || EDUCATION_LEVELS[2],
  );
  const [targetOccupationSlug, setTargetOccupationSlug] = useState(
    initialRoleSlug || userProfile?.targetOccupationSlug || 'data-analyst',
  );
  const [existingSkills, setExistingSkills] = useState<string[]>(
    userProfile?.existingSkills?.length
      ? userProfile.existingSkills
      : ['Excel / Spreadsheets', 'SQL (Basic)'],
  );
  const [customSkill, setCustomSkill] = useState('');
  const [currentExperience, setCurrentExperience] = useState(
    userProfile?.currentExperience || EXPERIENCE_LEVELS[1],
  );
  const [careerObjective, setCareerObjective] = useState(
    userProfile?.careerObjective ||
      'Secure an entry-level data or AI role in Malaysia within 6–12 months',
  );
  const [weeklyHours, setWeeklyHours] = useState<number>(userProfile?.weeklyHours || 10);
  const [learningApproach, setLearningApproach] = useState(
    userProfile?.learningApproach || LEARNING_APPROACHES[0],
  );

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveBanner, setSaveBanner] = useState<string | null>(null);
  const [updatingMilestoneId, setUpdatingMilestoneId] = useState<string | null>(null);

  useEffect(() => {
    if (initialRoleSlug && occupations.some((o) => o.slug === initialRoleSlug)) {
      setTargetOccupationSlug(initialRoleSlug);
    }
  }, [initialRoleSlug, occupations]);

  useEffect(() => {
    if (userProfile) {
      setEducationLevel(userProfile.educationLevel || EDUCATION_LEVELS[2]);
      if (!initialRoleSlug && userProfile.targetOccupationSlug) {
        setTargetOccupationSlug(userProfile.targetOccupationSlug);
      }
      if (userProfile.existingSkills?.length) setExistingSkills(userProfile.existingSkills);
      if (userProfile.currentExperience) setCurrentExperience(userProfile.currentExperience);
      if (userProfile.careerObjective) setCareerObjective(userProfile.careerObjective);
      if (userProfile.weeklyHours) setWeeklyHours(userProfile.weeklyHours);
      if (userProfile.learningApproach) setLearningApproach(userProfile.learningApproach);
    }
  }, [userProfile, initialRoleSlug]);

  useEffect(() => {
    if (activeRoadmap) {
      setShowBuilder(false);
    }
  }, [activeRoadmap?.id]);

  function applyPreset(preset: (typeof QUICK_START_PRESETS)[number]) {
    setEducationLevel(preset.educationLevel);
    setTargetOccupationSlug(preset.targetOccupationSlug);
    setExistingSkills(preset.existingSkills);
    setCurrentExperience(preset.currentExperience);
    setCareerObjective(preset.careerObjective);
    setWeeklyHours(preset.weeklyHours);
    setLearningApproach(preset.learningApproach);
  }

  function toggleSkill(skill: string) {
    setExistingSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
  }

  function addCustomSkill() {
    const trimmed = customSkill.trim();
    if (!trimmed || existingSkills.includes(trimmed)) return;
    setExistingSkills((prev) => [...prev, trimmed]);
    setCustomSkill('');
  }

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setGenerating(true);
    setError(null);
    setSaveBanner(null);

    try {
      const res = await optionalAuthFetch('/api/roadmap/generate', {
        method: 'POST',
        body: JSON.stringify({
          educationLevel,
          targetOccupationSlug,
          existingSkills,
          currentExperience,
          careerObjective,
          weeklyHours,
          learningApproach,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to generate roadmap.');
      }
      onRoadmapUpdated(data.roadmap as PersonalRoadmapData);
      setShowBuilder(false);
      setSaveBanner(
        data.persisted
          ? 'Your personalized roadmap and preferences have been saved to your account.'
          : 'Roadmap generated for this session. Sign in with Google to save progress across devices.',
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Roadmap generation failed.');
    } finally {
      setGenerating(false);
    }
  }

  async function updateMilestoneStatus(
    milestoneId: string,
    nextStatus: 'not_started' | 'in_progress' | 'completed',
  ) {
    if (!activeRoadmap) return;

    const updatedMilestones = activeRoadmap.milestones.map((m) =>
      m.id === milestoneId ? { ...m, status: nextStatus } : m,
    );
    onRoadmapUpdated({ ...activeRoadmap, milestones: updatedMilestones });

    if (!isSignedIn || !activeRoadmap.id) return;

    setUpdatingMilestoneId(milestoneId);
    try {
      const res = await authFetch(
        `/api/roadmap/${activeRoadmap.id}/milestones/${encodeURIComponent(milestoneId)}`,
        {
          method: 'PATCH',
          body: JSON.stringify({ status: nextStatus }),
        },
      );
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to save milestone progress.');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not persist milestone update.');
    } finally {
      setUpdatingMilestoneId(null);
    }
  }

  const communityBySlug = new Map(communities.map((c) => [c.slug, c]));
  const signalBySlug = new Map(signals.map((s) => [s.slug, s]));

  const completedCount =
    activeRoadmap?.milestones.filter((m) => m.status === 'completed').length ?? 0;
  const totalCount = activeRoadmap?.milestones.length ?? 0;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#0D6E7A] font-semibold">
            Module 5 · Personal Roadmap · Malaysia Data & AI
          </p>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
            Your Personalized Career Roadmap
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Turn Malaysia’s industry signals, role expectations, and your available weekly study
            time into a realistic, step-by-step plan.
          </p>
        </div>

        {activeRoadmap && (
          <button
            type="button"
            onClick={() => setShowBuilder((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white hover:border-[#0D6E7A] border border-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            {showBuilder ? 'View Active Roadmap' : 'Update My Inputs'}
          </button>
        )}
      </section>

      {error && (
        <div className="p-4 border border-red-200 bg-red-50 text-sm text-red-800 rounded-xl">
          {error}
        </div>
      )}

      {saveBanner && (
        <div className="p-4 border border-slate-200 bg-white text-sm text-slate-700 rounded-xl flex flex-wrap items-center justify-between gap-3">
          <span>{saveBanner}</span>
          {!isSignedIn && (
            <button
              type="button"
              onClick={onSignIn}
              className="text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap"
            >
              Sign in with Google
            </button>
          )}
        </div>
      )}

      {/* Friendly Roadmap Builder */}
      {showBuilder && (
        <form onSubmit={handleGenerate} className="surface-card p-6 lg:p-8 space-y-7">
          {/* Quick-Start Presets */}
          <div className="space-y-2.5 pb-6 border-b border-slate-100">
            <div className="space-y-0.5">
              <h2 className="text-base font-bold text-slate-900">
                Quick-Start Templates (Optional)
              </h2>
              <p className="text-xs text-slate-500">
                Tap a common Malaysian learner profile to pre-fill the form, then fine-tune anything
                below.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_START_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-[#F8FAFC] hover:bg-[#0D6E7A]/8 hover:text-[#0D6E7A] border border-slate-200 hover:border-[#0D6E7A]/40 rounded-xl transition-colors whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label htmlFor="rm-industry" className="block text-xs font-semibold text-slate-700">
                Selected Industry & Market
              </label>
              <input
                id="rm-industry"
                type="text"
                disabled
                value="Malaysia — Data Science, Data Analytics & AI"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 text-slate-600 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rm-role" className="block text-xs font-semibold text-slate-700">
                Target Occupation
              </label>
              <select
                id="rm-role"
                value={targetOccupationSlug}
                onChange={(e) => setTargetOccupationSlug(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
              >
                {occupations.map((occ) => (
                  <option key={occ.slug} value={occ.slug}>
                    {occ.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rm-edu" className="block text-xs font-semibold text-slate-700">
                Education Level
              </label>
              <select
                id="rm-edu"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
              >
                {EDUCATION_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rm-exp" className="block text-xs font-semibold text-slate-700">
                Current Experience
              </label>
              <select
                id="rm-exp"
                value={currentExperience}
                onChange={(e) => setCurrentExperience(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
              >
                {EXPERIENCE_LEVELS.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="rm-hours" className="block text-xs font-semibold text-slate-700">
                Available Study Time:{' '}
                <span className="font-mono text-[#0D6E7A] tabular-nums">{weeklyHours} hrs/week</span>
              </label>
              <input
                id="rm-hours"
                type="range"
                min={4}
                max={35}
                step={1}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="w-full accent-[#0D6E7A]"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                <span>4 hrs/wk</span>
                <span>15 hrs/wk</span>
                <span>35 hrs/wk</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rm-approach" className="block text-xs font-semibold text-slate-700">
                Preferred Learning Style
              </label>
              <select
                id="rm-approach"
                value={learningApproach}
                onChange={(e) => setLearningApproach(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
              >
                {LEARNING_APPROACHES.map((ap) => (
                  <option key={ap} value={ap}>
                    {ap}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="rm-objective" className="block text-xs font-semibold text-slate-700">
              Career Objective
            </label>
            <input
              id="rm-objective"
              type="text"
              value={careerObjective}
              onChange={(e) => setCareerObjective(e.target.value)}
              required
              minLength={4}
              maxLength={300}
              className="w-full px-3.5 py-2.5 text-sm bg-white text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
            />
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between gap-2">
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Your Existing Skills (Self-Reported)
                </label>
                <p className="text-[11px] text-slate-500">
                  Tap everything you already have basic comfort with—never treated as a formal test.
                </p>
              </div>
              <span className="text-xs font-mono text-[#0D6E7A] tabular-nums">
                {existingSkills.length} selected
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {COMMON_SKILL_OPTIONS.map((sk) => {
                const active = existingSkills.includes(sk);
                return (
                  <button
                    key={sk}
                    type="button"
                    onClick={() => toggleSkill(sk)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-xl border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#0D6E7A] text-white border-[#0D6E7A]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-[#0D6E7A]/50'
                    }`}
                  >
                    {sk}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 max-w-md pt-1">
              <input
                type="text"
                value={customSkill}
                onChange={(e) => setCustomSkill(e.target.value)}
                placeholder="Add another skill (e.g., R, dbt, FastAPI)..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomSkill();
                  }
                }}
                className="flex-1 px-3.5 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-[#0D6E7A]"
              />
              <button
                type="button"
                onClick={addCustomSkill}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              {isSignedIn
                ? 'Signed in — roadmap and progress sync automatically to your account.'
                : 'Generate immediately as a guest, or sign in with Google to save across visits.'}
            </p>
            <button
              type="submit"
              disabled={generating}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0D6E7A] hover:bg-[#0A5660] disabled:opacity-60 rounded-xl transition-colors whitespace-nowrap shadow-xs"
            >
              {generating && <Loader2 className="w-4 h-4 animate-spin" />}
              {generating ? 'Building Your Malaysia Roadmap...' : 'Generate Personalized Roadmap'}
            </button>
          </div>
        </form>
      )}

      {/* Active Roadmap Output */}
      {activeRoadmap && !showBuilder && (
        <div className="space-y-8">
          <section className="surface-card p-6 lg:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-5 border-b border-slate-100">
              <div className="space-y-1">
                <p className="text-xs font-mono text-[#0D6E7A] font-semibold">
                  Active Target Plan · Malaysia Data & AI
                </p>
                <h2 className="text-2xl font-bold text-slate-900">
                  {activeRoadmap.occupationTitle} Roadmap
                </h2>
              </div>
              <div className="min-w-[240px] space-y-2">
                <div className="flex justify-between text-xs font-mono text-slate-600 tabular-nums">
                  <span>Overall completion</span>
                  <span className="font-semibold text-[#0D6E7A]">
                    {completedCount}/{totalCount} ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0D6E7A] rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3 leading-relaxed">
              <span className="font-semibold text-slate-800">Self-Reported Assessment Notice: </span>
              {activeRoadmap.assessmentDisclaimer}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-3">
                <h3 className="text-base font-bold text-slate-900">Your Self-Reported Strengths</h3>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                  {activeRoadmap.selfReportedSummary.strengths.map((st, idx) => (
                    <li key={idx}>{st}</li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <h4 className="text-sm font-bold text-slate-900">Technical Skills to Build</h4>
                  <p className="text-xs font-mono text-slate-700 leading-relaxed">
                    {activeRoadmap.technicalSkillsToDevelop.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3 lg:border-l lg:border-slate-100 lg:pl-8">
                <h3 className="text-base font-bold text-slate-900">
                  Key Skill Gaps & Why They Matter in Malaysia
                </h3>
                <div className="divide-y divide-slate-100">
                  {activeRoadmap.selfReportedSummary.skillGaps.map((gap) => (
                    <div key={gap.skill} className="py-3 first:pt-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900">{gap.skill}</span>
                        <span className="text-xs font-mono text-amber-800 whitespace-nowrap">
                          {gap.priority} Priority
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{gap.whyItMatters}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Milestone Tracker */}
          <section className="surface-card p-6 lg:p-8 space-y-5">
            <div className="pb-4 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Step-by-Step Milestones</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Track your progress as you finish each phase.{' '}
                {isSignedIn
                  ? 'Updates are saved automatically.'
                  : 'Sign in with Google to save checkmarks across sessions.'}
              </p>
            </div>

            <div className="divide-y divide-slate-200">
              {activeRoadmap.milestones.map((ms) => (
                <div key={ms.id} className="py-6 first:pt-0 last:pb-0 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 tabular-nums">
                        <span className="font-semibold text-[#0D6E7A]">{ms.phase}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ms.weekRange}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{ms.title}</h3>
                    </div>

                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0">
                      {(
                        [
                          { value: 'not_started', label: 'To Do', icon: Circle },
                          { value: 'in_progress', label: 'In Progress', icon: Clock },
                          { value: 'completed', label: 'Done', icon: CheckCircle2 },
                        ] as const
                      ).map((opt) => {
                        const Icon = opt.icon;
                        const active = ms.status === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            disabled={updatingMilestoneId === ms.id}
                            onClick={() => updateMilestoneStatus(ms.id, opt.value)}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                              active
                                ? opt.value === 'completed'
                                  ? 'bg-emerald-700 text-white font-semibold'
                                  : 'bg-white text-slate-900 shadow-xs font-semibold'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">{ms.description}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
                    <p className="text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-800">Why relevant now: </span>
                      {ms.relevanceReason}
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-800">Deliverable: </span>
                      {ms.deliverable}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-slate-500">
                    Skills: {ms.skillsTargeted.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Practical Malaysia Projects + Learning Priorities */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            <div className="lg:col-span-7 surface-card p-6 lg:p-7 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
                Practical Malaysia Portfolio Projects
              </h2>
              <div className="divide-y divide-slate-100">
                {activeRoadmap.practicalProjects.map((proj) => (
                  <div key={proj.title} className="py-4 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{proj.title}</h3>
                      <span className="text-xs font-mono text-[#0D6E7A] whitespace-nowrap">
                        {proj.difficulty}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{proj.malaysiaContext}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Why it stands out: {proj.whyRelevant}
                    </p>
                    <p className="text-xs font-mono text-slate-500">
                      Skills: {proj.skillsApplied.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="surface-card p-6 space-y-4">
                <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
                  Learning Priorities & Next Steps
                </h2>
                <ol className="space-y-3">
                  {activeRoadmap.learningPriorities.map((lp) => (
                    <li key={lp.order} className="text-sm space-y-0.5">
                      <p className="font-bold text-slate-900">
                        {lp.order}. {lp.focus}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">{lp.rationale}</p>
                    </li>
                  ))}
                </ol>
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <h3 className="text-xs font-semibold text-slate-500">Career Preparation</h3>
                  <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                    {activeRoadmap.careerPreparationSteps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="surface-card p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
                  Connected Communities & Signals
                </h2>
                <div className="space-y-2.5">
                  {activeRoadmap.recommendedCommunitySlugs.map((slug) => {
                    const comm = communityBySlug.get(slug);
                    if (!comm) return null;
                    return (
                      <div key={slug} className="flex items-center justify-between gap-3 text-xs">
                        <span className="font-medium text-slate-800">{comm.name}</span>
                        <a
                          href={comm.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#0D6E7A] font-semibold hover:underline whitespace-nowrap shrink-0"
                        >
                          Official Site <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    );
                  })}
                </div>
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <p className="text-xs font-semibold text-slate-500">Signals informing this plan</p>
                  {activeRoadmap.connectedSignalSlugs.map((slug) => {
                    const sig = signalBySlug.get(slug);
                    if (!sig) return null;
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => onOpenTrace(sig.slug)}
                        className="w-full text-left flex items-start justify-between gap-2 text-xs text-slate-700 hover:text-[#0D6E7A]"
                      >
                        <span className="line-clamp-1">{sig.headline}</span>
                        <GitBranch className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0D6E7A]" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
