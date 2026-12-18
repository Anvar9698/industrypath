import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, GitBranch, MessageSquare, Scale } from 'lucide-react';
import type {
  CommunityItem,
  FutureScenarioItem,
  IndustrySignalItem,
  ModuleKey,
  OccupationItem,
} from '../types/intelligence.ts';

export interface CareersPayload {
  occupations: OccupationItem[];
  signals: IndustrySignalItem[];
  scenarios: FutureScenarioItem[];
  communities: CommunityItem[];
}

interface CareersSkillsViewProps {
  data: CareersPayload;
  initialRoleSlug?: string;
  onNavigateModule: (module: ModuleKey, detailSlug?: string) => void;
  onOpenTrace: (signalSlug: string) => void;
  onAskAssistant: (prompt?: string) => void;
}

type RoleSectionTab = 'overview' | 'skills' | 'market' | 'ai-impact';

const ROLE_TABS: { key: RoleSectionTab; label: string }[] = [
  { key: 'overview', label: 'Daily Role & Tasks' },
  { key: 'skills', label: 'Skills & Tools' },
  { key: 'market', label: 'Malaysia Market & Path' },
  { key: 'ai-impact', label: 'AI Evolution & Signals' },
];

export function CareersSkillsView({
  data,
  initialRoleSlug,
  onNavigateModule,
  onOpenTrace,
  onAskAssistant,
}: CareersSkillsViewProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialRoleSlug || data.occupations[0]?.slug || 'data-analyst',
  );
  const [activeTab, setActiveTab] = useState<RoleSectionTab>('overview');
  const [compareMode, setCompareMode] = useState(false);
  const [compareSlug, setCompareSlug] = useState<string>('data-scientist');

  useEffect(() => {
    if (initialRoleSlug && data.occupations.some((o) => o.slug === initialRoleSlug)) {
      setSelectedSlug(initialRoleSlug);
    }
  }, [initialRoleSlug, data.occupations]);

  const role = data.occupations.find((o) => o.slug === selectedSlug) ?? data.occupations[0];
  const comparedRole =
    data.occupations.find((o) => o.slug === compareSlug) ??
    data.occupations[2] ??
    data.occupations[0];

  if (!role) return null;

  const connectedSignals = data.signals.filter((s) => s.relatedRoles.includes(role.slug));
  const connectedCommunities = data.communities.filter((c) => c.relatedRoles.includes(role.slug));

  return (
    <div className="space-y-8">
      {/* Header + Compare Mode */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[#0D6E7A] font-semibold">
            Module 3 · Career & Skills Intelligence · Malaysia
          </p>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
            Explore & Compare Six Data & AI Careers
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Pick an occupation below to explore real daily tasks, entry requirements, Malaysia
            demand context, and how AI reshapes the role.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCompareMode((v) => !v)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
            compareMode
              ? 'bg-[#0F1D2E] text-white border-[#0F1D2E]'
              : 'bg-white text-slate-700 border-slate-200 hover:border-[#0D6E7A]'
          }`}
        >
          <Scale className="w-4 h-4" />
          {compareMode ? 'Exit Role Comparison' : 'Compare Two Roles'}
        </button>
      </section>

      {/* Friendly 6-Occupation Card Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {data.occupations.map((occ) => {
          const active = selectedSlug === occ.slug;
          return (
            <button
              key={occ.slug}
              type="button"
              onClick={() => setSelectedSlug(occ.slug)}
              className={`text-left px-3.5 py-3 rounded-xl border transition-all ${
                active
                  ? 'bg-[#0D6E7A] text-white border-[#0D6E7A] shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#0D6E7A]/60 hover:text-slate-900'
              }`}
            >
              <p className="text-xs font-bold leading-snug">{occ.shortTitle}</p>
              <p
                className={`text-[10px] mt-1 truncate ${
                  active ? 'text-teal-100' : 'text-slate-400'
                }`}
              >
                {occ.category}
              </p>
            </button>
          );
        })}
      </div>

      {/* Side-by-Side Comparison Panel */}
      {compareMode && (
        <section className="surface-card p-6 lg:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {role.title} vs. {comparedRole.title}
              </h2>
              <p className="text-xs text-slate-500">
                Side-by-side look at focus, tools, Malaysian hubs, and AI-era shifts.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <label
                htmlFor="compare-role-select"
                className="text-xs text-slate-500 whitespace-nowrap"
              >
                Compare against:
              </label>
              <select
                id="compare-role-select"
                value={compareSlug}
                onChange={(e) => setCompareSlug(e.target.value)}
                className="text-xs font-semibold border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-800 focus:outline-none focus:border-[#0D6E7A]"
              >
                {data.occupations.map((occ) => (
                  <option key={occ.slug} value={occ.slug}>
                    {occ.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-2.5 pr-4 w-44">Dimension</th>
                  <th className="py-2.5 px-4 text-[#0D6E7A]">{role.title}</th>
                  <th className="py-2.5 pl-4 text-slate-900">{comparedRole.title}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 align-top">
                <tr>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-500">Core Focus</td>
                  <td className="py-3.5 px-4 text-slate-700">{role.overview}</td>
                  <td className="py-3.5 pl-4 text-slate-700">{comparedRole.overview}</td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-500">Key Skills</td>
                  <td className="py-3.5 px-4 text-xs text-slate-700">
                    {role.technicalSkills.map((s) => s.name).join(' · ')}
                  </td>
                  <td className="py-3.5 pl-4 text-xs text-slate-700">
                    {comparedRole.technicalSkills.map((s) => s.name).join(' · ')}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-500">Tools</td>
                  <td className="py-3.5 px-4 text-xs font-mono text-slate-700">
                    {role.tools.join(', ')}
                  </td>
                  <td className="py-3.5 pl-4 text-xs font-mono text-slate-700">
                    {comparedRole.tools.join(', ')}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 text-xs font-semibold text-slate-500">AI-Era Shift</td>
                  <td className="py-3.5 px-4 text-xs text-slate-700">{role.aiEvolution.summary}</td>
                  <td className="py-3.5 pl-4 text-xs text-slate-700">
                    {comparedRole.aiEvolution.summary}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Main Role Dossier Card with Friendly Sub-Tabs */}
      <section className="surface-card overflow-hidden">
        <div className="p-6 lg:p-8 border-b border-slate-100 flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-mono text-[#0D6E7A] font-medium">
              {role.category} · Malaysia Career Profile
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900">{role.title}</h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">{role.overview}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                onAskAssistant(
                  `Tell me how to break into a ${role.title} role in Malaysia as a student or fresh graduate, and what mistakes to avoid.`,
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#0D6E7A]" />
              Ask AI About Role
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('roadmap', role.slug)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0D6E7A] hover:bg-[#0A5660] rounded-xl transition-colors whitespace-nowrap"
            >
              Build {role.shortTitle} Roadmap
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Clean Inner Tab Bar */}
        <div className="px-6 lg:px-8 pt-4 border-b border-slate-100 flex flex-wrap items-center gap-6 bg-[#FAFBFD]">
          {ROLE_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.key
                  ? 'border-[#0D6E7A] text-[#0D6E7A]'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 lg:p-8">
          {/* Sub-Tab 1: Daily Role & Tasks */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900">Typical Responsibilities</h3>
                <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                  {role.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900">What You Actually Do Daily</h3>
                <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                  {role.dailyTasks.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Sub-Tab 2: Skills & Tools */}
          {activeTab === 'skills' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-base font-bold text-slate-900">Technical Skills Priority</h3>
                <div className="divide-y divide-slate-100">
                  {role.technicalSkills.map((sk) => {
                    const widthClass =
                      sk.priority === 'Core'
                        ? 'w-full bg-[#0D6E7A]'
                        : sk.priority === 'Growing'
                          ? 'w-4/5 bg-[#2A8A96]'
                          : 'w-2/3 bg-slate-400';
                    return (
                      <div key={sk.name} className="py-3.5 first:pt-0 space-y-1.5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold text-slate-900">{sk.name}</span>
                          <span className="text-xs font-mono text-[#0D6E7A] whitespace-nowrap">
                            {sk.priority}
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${widthClass}`} />
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{sk.context}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-slate-100 lg:pl-8">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900">Common Tools & Stack</h3>
                  <p className="text-sm font-mono text-slate-700 leading-relaxed">
                    {role.tools.join(' · ')}
                  </p>
                </div>
                <div className="space-y-2.5 pt-4 border-t border-slate-100">
                  <h3 className="text-base font-bold text-slate-900">Essential Soft Skills</h3>
                  <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                    {role.softSkills.map((sk, idx) => (
                      <li key={idx}>{sk}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Sub-Tab 3: Malaysia Market, Entry Bar, Salary & Progression */}
          {activeTab === 'market' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900">
                      Education & Entry-Level Bar in Malaysia
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {role.educationRequirements}
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
                    {role.entryLevelRequirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900">Malaysia Job Market</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {role.malaysiaMarketInfo.demandContext}
                    </p>
                    <p className="text-xs text-slate-500 pt-1">
                      Hubs: {role.malaysiaMarketInfo.primaryHubs.join(' · ')}
                    </p>
                    <p className="text-xs text-slate-500">
                      Sectors: {role.malaysiaMarketInfo.keySectors.join(' · ')}
                    </p>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-900">Salary Transparency</h4>
                      <span className="text-[11px] font-mono text-amber-800">
                        {role.salaryInfo.available ? 'Verified Range' : 'Official Figure Unavailable'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {role.salaryInfo.summary}
                    </p>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {role.salaryInfo.sourceNote}{' '}
                      {role.salaryInfo.sourceUrl && (
                        <a
                          href={role.salaryInfo.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[#0D6E7A] font-semibold hover:underline"
                        >
                          {role.salaryInfo.publisher} <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 space-y-4">
                <h3 className="text-base font-bold text-slate-900">Career Progression Ladder</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {role.careerProgression.map((step) => (
                    <div
                      key={step.stage}
                      className="p-4 bg-[#FAFBFD] border border-slate-200/80 rounded-xl space-y-1.5"
                    >
                      <p className="text-xs font-mono font-semibold text-[#0D6E7A] tabular-nums">
                        {step.stage}
                      </p>
                      <p className="text-sm font-bold text-slate-900">{step.titles.join(' / ')}</p>
                      <p className="text-xs text-slate-600 leading-relaxed">{step.focus}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-500">
                  <span>Related roles to explore:</span>
                  {role.relatedRoleSlugs.map((relSlug) => {
                    const rel = data.occupations.find((o) => o.slug === relSlug);
                    if (!rel) return null;
                    return (
                      <button
                        key={relSlug}
                        type="button"
                        onClick={() => setSelectedSlug(relSlug)}
                        className="font-semibold text-[#0D6E7A] hover:underline"
                      >
                        {rel.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Sub-Tab 4: AI Evolution & Connected Signals / Communities */}
          {activeTab === 'ai-impact' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-[#0D6E7A] font-medium">
                    Role Transformation · {role.aiEvolution.epistemicLabel}
                  </p>
                  <h3 className="text-base font-bold text-slate-900">
                    How Emerging AI Tools Reshape the {role.title} Role
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{role.aiEvolution.summary}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-xl space-y-2">
                    <h4 className="text-xs font-bold text-slate-700">
                      Tasks Increasingly Automated or Assisted
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                      {role.aiEvolution.automatingTasks.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-5 bg-[#0D6E7A]/[0.04] border border-[#0D6E7A]/20 rounded-xl space-y-2">
                    <h4 className="text-xs font-bold text-slate-900">
                      Tasks Growing in Human & Strategic Value
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                      {role.aiEvolution.expandingTasks.map((t, i) => (
                        <li key={i}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-7">
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900">
                    Malaysia Signals Affecting {role.title}s
                  </h4>
                  <div className="divide-y divide-slate-100">
                    {connectedSignals.map((sig) => (
                      <div
                        key={sig.slug}
                        className="py-3 first:pt-0 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <p className="text-[11px] font-mono text-slate-500">
                            {sig.source.publisher} · {sig.publishedAt}
                          </p>
                          <p className="text-sm font-medium text-slate-900">{sig.headline}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenTrace(sig.slug)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0 pt-1"
                        >
                          <GitBranch className="w-3.5 h-3.5" />
                          Trace
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900">
                    Relevant Communities for {role.title}s
                  </h4>
                  <div className="divide-y divide-slate-100">
                    {connectedCommunities.slice(0, 4).map((comm) => (
                      <div
                        key={comm.slug}
                        className="py-3 first:pt-0 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium text-slate-900">{comm.name}</p>
                          <p className="text-xs text-slate-500">
                            {comm.category} · {comm.geoScope}
                          </p>
                        </div>
                        <a
                          href={comm.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0 pt-1"
                        >
                          Official Site <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
