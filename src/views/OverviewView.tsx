import { ArrowRight, ExternalLink, GitBranch, MessageSquare } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { EditorialImage } from '../components/EditorialImage.tsx';
import type {
  CommunityItem,
  FutureScenarioItem,
  IndustrySignalItem,
  ModuleKey,
  OccupationItem,
  PersonalRoadmapData,
  SourceRecord,
} from '../types/intelligence.ts';

export interface OverviewPayload {
  metadata: {
    marketName: string;
    industryName: string;
    shortName: string;
    overview: string;
    lastCuratedDate: string;
  };
  signals: IndustrySignalItem[];
  scenarios: FutureScenarioItem[];
  occupations: OccupationItem[];
  communities: CommunityItem[];
  sources: SourceRecord[];
  emergingTrends: {
    title: string;
    epistemicLabel: string;
    horizon: string;
    description: string;
    sourceCode: string;
  }[];
  skillShiftChart: {
    skill: string;
    coreWeight: number;
    aiEraShift: number;
    rolesCount: number;
  }[];
}

interface OverviewViewProps {
  data: OverviewPayload;
  activeRoadmap: PersonalRoadmapData | null;
  targetOccupationSlug: string;
  onSelectFocusRole: (slug: string) => void;
  onNavigateModule: (module: ModuleKey, detailSlug?: string) => void;
  onOpenTrace: (signalSlug: string) => void;
  onAskAssistant: (prompt?: string) => void;
}

const CONNECTION_CHAIN = [
  { step: '01', label: 'Industry Signal', module: 'industry' as ModuleKey },
  { step: '02', label: 'Future Scenario', module: 'future' as ModuleKey },
  { step: '03', label: 'Career & Skills', module: 'careers' as ModuleKey },
  { step: '04', label: 'Communities', module: 'communities' as ModuleKey },
  { step: '05', label: 'My Roadmap', module: 'roadmap' as ModuleKey },
];

export function OverviewView({
  data,
  activeRoadmap,
  targetOccupationSlug,
  onSelectFocusRole,
  onNavigateModule,
  onOpenTrace,
  onAskAssistant,
}: OverviewViewProps) {
  const completedCount =
    activeRoadmap?.milestones.filter((m) => m.status === 'completed').length ?? 0;
  const totalMilestones = activeRoadmap?.milestones.length ?? 0;
  const progressPct =
    totalMilestones > 0 ? Math.round((completedCount / totalMilestones) * 100) : 0;

  const targetOccupation =
    data.occupations.find((o) => o.slug === targetOccupationSlug) ?? data.occupations[0];

  const roleAlignedSignals = data.signals.filter((s) =>
    s.relatedRoles.includes(targetOccupation?.slug ?? 'data-analyst'),
  );
  const displayedSignals = (roleAlignedSignals.length >= 2 ? roleAlignedSignals : data.signals).slice(
    0,
    3,
  );

  const recommendedCommunities = data.communities
    .filter((c) => c.relatedRoles.includes(targetOccupation?.slug ?? 'data-analyst'))
    .slice(0, 4);

  return (
    <div className="space-y-9">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch surface-card overflow-hidden">
        <div className="lg:col-span-7 p-7 lg:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
              <span className="text-[#0D6E7A] font-semibold">Malaysia Intelligence</span>
              <span aria-hidden="true">·</span>
              <span>{data.metadata.industryName}</span>
            </div>
            <h1 className="text-3xl lg:text-[38px] font-bold tracking-tight text-slate-900 leading-[1.14]">
              Understand the Industry. Navigate Your Career. Prepare for the Future.
            </h1>
            <p className="text-[15px] text-slate-600 leading-relaxed max-w-xl">
              Explore verified Malaysian Data & AI shifts, inspect how they reshape six core roles,
              and turn real evidence into a practical personal study plan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigateModule('roadmap', targetOccupation?.slug)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D6E7A] hover:bg-[#0A5660] rounded-xl transition-colors whitespace-nowrap shadow-xs"
            >
              {activeRoadmap ? 'Continue My Roadmap' : 'Build My Personal Roadmap'}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenTrace(displayedSignals[0]?.slug ?? data.signals[0]?.slug)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors whitespace-nowrap"
            >
              <GitBranch className="w-4 h-4 text-[#0D6E7A]" />
              Trace Signal to Roadmap
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[250px] lg:min-h-full bg-slate-900">
          <EditorialImage
            src="/src/assets/images/hero_kl_tech_skyline_1797596742709.jpg"
            alt="Kuala Lumpur technology and financial skyline at golden hour"
            fallbackTitle="Malaysia Digital & AI Ecosystem"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 text-white space-y-1">
            <p className="text-[11px] text-slate-200 font-mono">
              Verified Sources · Updated {data.metadata.lastCuratedDate}
            </p>
            <p className="text-sm font-medium leading-snug">
              Grounded in MDEC, NAIO, TalentCorp, DOSM, PIKOM, WEF & ILO research
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Focus Role Switcher + Connected System Map */}
      <section className="surface-card p-6 lg:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h2 className="text-base font-bold text-slate-900">
              Personalize Your View by Target Career
            </h2>
            <p className="text-xs text-slate-500">
              Select a role below to filter signals, communities, and roadmap shortcuts on this page.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {data.occupations.map((occ) => (
              <button
                key={occ.slug}
                type="button"
                onClick={() => onSelectFocusRole(occ.slug)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  targetOccupation?.slug === occ.slug
                    ? 'bg-white text-[#0D6E7A] shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {occ.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Visual 5-Dimension Connected Flow Bar */}
        <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-5 gap-3">
          {CONNECTION_CHAIN.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              onClick={() => onNavigateModule(item.module, targetOccupation?.slug)}
              className="group text-left px-3.5 py-3 rounded-xl bg-[#F8FAFC] hover:bg-[#0D6E7A]/6 border border-slate-200/80 hover:border-[#0D6E7A]/40 transition-colors flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-mono text-[#0D6E7A] font-semibold">{item.step}</p>
                <p className="text-xs font-semibold text-slate-800 group-hover:text-[#0D6E7A] truncate">
                  {item.label}
                </p>
              </div>
              {idx < CONNECTION_CHAIN.length - 1 ? (
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0D6E7A] shrink-0" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5 text-[#0D6E7A] shrink-0" />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Signals Relevant to Focus Role + Roadmap Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-8 surface-card p-6 lg:p-7 space-y-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Malaysia Signals Affecting {targetOccupation?.title ?? 'Data & AI'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Verified developments linked directly to future scenarios, skills, and career decisions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateModule('industry')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0"
            >
              All Signals <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {displayedSignals.map((sig) => (
              <article key={sig.slug} className="py-5 first:pt-0 last:pb-0 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                  <span className="font-semibold text-slate-700">{sig.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{sig.epistemicCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{sig.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{sig.source.publisher}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-snug">{sig.headline}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{sig.whyItMatters}</p>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-slate-500">
                    Skills: {sig.relatedSkills.slice(0, 3).join(' · ')}
                  </p>
                  <div className="flex items-center gap-4">
                    <a
                      href={sig.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 whitespace-nowrap"
                    >
                      Source <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenTrace(sig.slug)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      Trace 7-Step Impact
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right Column: Personal Roadmap + Quick AI Question */}
        <div className="lg:col-span-4 space-y-6">
          <div className="surface-card p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">Your Personal Roadmap</h2>
              <button
                type="button"
                onClick={() => onNavigateModule('roadmap', targetOccupation?.slug)}
                className="text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap"
              >
                Open Plan
              </button>
            </div>

            {activeRoadmap ? (
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-xs text-slate-500">Active target role</p>
                  <p className="text-sm font-bold text-slate-900">
                    {activeRoadmap.occupationTitle}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-600 font-mono tabular-nums">
                    <span>Progress</span>
                    <span>
                      {completedCount}/{totalMilestones} ({progressPct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0D6E7A] rounded-full transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-1.5">
                  <p className="text-xs font-medium text-slate-500">Top focus gaps</p>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {activeRoadmap.selfReportedSummary.skillGaps.slice(0, 3).map((gap) => (
                      <li key={gap.skill}>
                        {gap.skill} <span className="text-slate-400">· {gap.priority}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Turn your weekly hours and current skills into a Malaysia-ready{' '}
                  <span className="font-semibold text-slate-900">{targetOccupation?.title}</span>{' '}
                  roadmap with real OpenDOSM projects.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateModule('roadmap', targetOccupation?.slug)}
                  className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#0D6E7A] hover:bg-[#0A5660] rounded-xl transition-colors"
                >
                  Create {targetOccupation?.shortTitle} Roadmap
                </button>
              </div>
            )}
          </div>

          <div className="surface-card p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900">Have a Career Question?</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ask our grounded advisor about {targetOccupation?.title} skills, GenAI impact, or
              Malaysian communities—with direct citations.
            </p>
            <button
              type="button"
              onClick={() =>
                onAskAssistant(
                  `What skills should a Malaysian fresh graduate prioritize for a ${targetOccupation?.title ?? 'Data Analyst'} role right now?`,
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0D6E7A] bg-[#0D6E7A]/8 hover:bg-[#0D6E7A]/14 rounded-xl transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Ask About {targetOccupation?.shortTitle}
            </button>
          </div>
        </div>
      </section>

      {/* Skill Shift Chart + Emerging Trends */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <div className="lg:col-span-7 surface-card p-6 lg:p-7 flex flex-col justify-between space-y-4">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                How AI Is Shifting Core Skills in Malaysia
              </h2>
              <button
                type="button"
                onClick={() => onNavigateModule('careers', targetOccupation?.slug)}
                className="text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0"
              >
                Inspect Roles
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Directional comparison of pre-GenAI baseline priority vs. 2025–2026 employer focus
              across all 6 Data & AI occupations.
            </p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data.skillShiftChart}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  axisLine={{ stroke: '#cbd5e1' }}
                />
                <YAxis
                  type="category"
                  dataKey="skill"
                  width={145}
                  tick={{ fontSize: 12, fill: '#334155' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="coreWeight"
                  name="Pre-GenAI Baseline"
                  fill="#cbd5e1"
                  radius={[0, 4, 4, 0]}
                  barSize={10}
                />
                <Bar
                  dataKey="aiEraShift"
                  name="2025–2026 AI-Era Priority"
                  fill="#0D6E7A"
                  radius={[0, 4, 4, 0]}
                  barSize={10}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-slate-500">
            Evidence-Based Analysis synthesized from WEF Future of Jobs 2025, TalentCorp, and ILO
            research.
          </p>
        </div>

        <div className="lg:col-span-5 surface-card p-6 lg:p-7 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">Key Emerging Trends</h2>
            <button
              type="button"
              onClick={() => onNavigateModule('future')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap"
            >
              Scenarios <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {data.emergingTrends.map((trend) => (
              <div key={trend.title} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                <div className="text-xs text-slate-500 font-mono">
                  {trend.epistemicLabel} · {trend.horizon}
                </div>
                <h3 className="text-sm font-bold text-slate-900">{trend.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{trend.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Six Mapped Roles + Matched Communities */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        <div className="lg:col-span-7 surface-card p-6 lg:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Explore All 6 Occupations</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Click any role to see daily tasks, entry bar, Malaysia market context, and AI shifts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateModule('careers')}
              className="text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0"
            >
              Compare Roles
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {data.occupations.map((occ) => {
              const isFocus = occ.slug === targetOccupation?.slug;
              return (
                <button
                  key={occ.slug}
                  type="button"
                  onClick={() => onNavigateModule('careers', occ.slug)}
                  className={`text-left p-4 rounded-xl border transition-all space-y-1.5 group surface-interactive ${
                    isFocus
                      ? 'border-[#0D6E7A] bg-[#0D6E7A]/[0.03]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-[#0D6E7A]">
                      {occ.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0D6E7A] shrink-0" />
                  </div>
                  <p className="text-[11px] font-mono text-slate-500">{occ.category}</p>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {occ.overview}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 surface-card p-6 lg:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Matched Communities</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                For {targetOccupation?.title ?? 'Data Analyst'} · Official websites only
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateModule('communities')}
              className="text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0"
            >
              View All ({data.communities.length})
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {recommendedCommunities.map((comm) => (
              <div
                key={comm.slug}
                className="py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900">{comm.name}</p>
                  <p className="text-xs text-slate-500">
                    {comm.category} · {comm.geoScope}
                  </p>
                  <p className="text-xs text-slate-600 line-clamp-2">{comm.mainFocus}</p>
                </div>
                <a
                  href={comm.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0 pt-0.5"
                >
                  Visit <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
