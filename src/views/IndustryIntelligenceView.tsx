import { useState } from 'react';
import { ExternalLink, GitBranch } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage.tsx';
import type { IndustrySignalItem, ModuleKey, SourceRecord } from '../types/intelligence.ts';

export interface IndustryPayload {
  metadata: {
    marketName: string;
    industryName: string;
    overview: string;
    lastCuratedDate: string;
  };
  historyTimeline: {
    period: string;
    era: string;
    summary: string;
    keyMilestone: string;
    sourceCode: string;
  }[];
  landscapeSegments: {
    segment: string;
    maturity: string;
    hubs: string;
    description: string;
    primaryRoles: string[];
  }[];
  keyOrganizations: {
    name: string;
    type: string;
    role: string;
    url: string;
  }[];
  majorTechnologies: {
    name: string;
    adoptionStage: string;
    examples: string;
    relevance: string;
  }[];
  challengesOpportunities: {
    challenges: { title: string; description: string; evidenceType: string }[];
    opportunities: { title: string; description: string; evidenceType: string }[];
  };
  signals: IndustrySignalItem[];
  sources: SourceRecord[];
}

interface IndustryIntelligenceViewProps {
  data: IndustryPayload;
  onOpenTrace: (signalSlug: string) => void;
  onNavigateModule: (module: ModuleKey, detailSlug?: string) => void;
}

type IndustryTab = 'signals' | 'landscape' | 'ecosystem' | 'outlook';

const INDUSTRY_TABS: { key: IndustryTab; label: string }[] = [
  { key: 'signals', label: 'News & Signals' },
  { key: 'landscape', label: 'Landscape & History' },
  { key: 'ecosystem', label: 'Organizations & Tech' },
  { key: 'outlook', label: 'Challenges & Opportunities' },
];

const SIGNAL_CATEGORIES = [
  'All',
  'Infrastructure',
  'Regulation & Policy',
  'Talent & Skills',
  'Research & Innovation',
] as const;

export function IndustryIntelligenceView({
  data,
  onOpenTrace,
  onNavigateModule,
}: IndustryIntelligenceViewProps) {
  const [activeTab, setActiveTab] = useState<IndustryTab>('signals');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredSignals =
    selectedCategory === 'All'
      ? data.signals
      : data.signals.filter((s) => s.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch surface-card overflow-hidden">
        <div className="lg:col-span-7 p-7 lg:p-9 space-y-4">
          <p className="text-xs font-mono text-[#0D6E7A] font-semibold">
            Module 1 · Industry Intelligence · Malaysia
          </p>
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
            {data.metadata.industryName}
          </h1>
          <p className="text-[15px] text-slate-600 leading-relaxed">{data.metadata.overview}</p>
        </div>
        <div className="lg:col-span-5 min-h-[210px] bg-slate-100">
          <EditorialImage
            src="/src/assets/images/industry_data_center_my_1797596742961.jpg"
            alt="Malaysian cloud engineering and data analytics team collaborating in modern office"
            fallbackTitle="Malaysia Cloud & Analytics Operations"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Clean Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl shadow-xs">
        {INDUSTRY_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
              activeTab === tab.key
                ? 'bg-[#0D6E7A] text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Evidence-Linked Industry News & Signals */}
      {activeTab === 'signals' && (
        <section className="surface-card p-6 lg:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Evidence-Linked Malaysia Signals ({filteredSignals.length})
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Every item explains why it matters to Malaysia’s Data & AI market and connects to
                affected roles and skills.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl">
              {SIGNAL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-200">
            {filteredSignals.map((sig) => (
              <article key={sig.slug} className="py-6 first:pt-0 last:pb-0 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                    <span className="font-semibold text-slate-800">{sig.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sig.epistemicCategory}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sig.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sig.source.publisher}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenTrace(sig.slug)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0D6E7A] hover:bg-[#0A5660] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    Trace Full Impact
                  </button>
                </div>

                <h3 className="text-lg font-bold text-slate-900">{sig.headline}</h3>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">Summary</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{sig.summary}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">Why It Matters</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{sig.whyItMatters}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-3 lg:border-l lg:border-slate-100 lg:pl-6">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">Affected Segments</p>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {sig.affectedSegments.join(' · ')}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">
                        Occupational Implications
                      </p>
                      <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                        {sig.occupationalImplications.map((imp, idx) => (
                          <li key={idx}>{imp}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 mb-1">Related Skills</p>
                      <p className="text-xs text-slate-700">{sig.relatedSkills.join(' · ')}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                  <span>
                    {sig.source.evidenceType} · Retrieved {sig.source.retrievedAt}
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onNavigateModule('careers', sig.relatedRoles[0])}
                      className="text-[#0D6E7A] font-semibold hover:underline"
                    >
                      Inspect Affected Role
                    </button>
                    <a
                      href={sig.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0D6E7A] font-semibold hover:underline"
                    >
                      Original Source ({sig.source.publisher})
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: Landscape & History */}
      {activeTab === 'landscape' && (
        <div className="space-y-7">
          <section className="surface-card p-6 lg:p-8 space-y-6">
            <div className="pb-4 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">
                History & Evolution (2015–2026)
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                How Malaysia progressed from early BI pilots to hyperscale cloud and national AI governance.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.historyTimeline.map((item) => (
                <div key={item.period} className="space-y-2.5">
                  <p className="text-sm font-mono font-semibold text-[#0D6E7A] tabular-nums">
                    {item.period}
                  </p>
                  <h3 className="text-base font-bold text-slate-900">{item.era}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                    Milestone: {item.keyMilestone}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card p-6 lg:p-8 space-y-5">
            <div className="pb-4 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Current Malaysia Industry Segments</h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Key sectors hiring and deploying Data Science, Analytics & AI teams across Malaysia.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="py-3 pr-4">Segment</th>
                    <th className="py-3 px-4 whitespace-nowrap">Adoption Stage</th>
                    <th className="py-3 px-4 whitespace-nowrap">Primary Hubs</th>
                    <th className="py-3 pl-4">Active Roles & Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {data.landscapeSegments.map((seg) => (
                    <tr key={seg.segment} className="align-top">
                      <td className="py-4 pr-4 font-semibold text-slate-900 min-w-[220px]">
                        {seg.segment}
                      </td>
                      <td className="py-4 px-4 text-xs font-mono text-[#0D6E7A] whitespace-nowrap">
                        {seg.maturity}
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-600 whitespace-nowrap">
                        {seg.hubs}
                      </td>
                      <td className="py-4 pl-4 space-y-1.5">
                        <p className="text-sm text-slate-600 leading-relaxed">{seg.description}</p>
                        <p className="text-xs text-slate-500">
                          Roles: {seg.primaryRoles.join(' · ')}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: Organizations & Technologies */}
      {activeTab === 'ecosystem' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <div className="surface-card p-6 lg:p-7 space-y-5">
            <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
              Key Institutions & Organizations in Malaysia
            </h2>
            <div className="divide-y divide-slate-100">
              {data.keyOrganizations.map((org) => (
                <div key={org.name} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{org.name}</h3>
                      <p className="text-xs text-slate-500">{org.type}</p>
                    </div>
                    <a
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0"
                    >
                      Official Site <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{org.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-6 lg:p-7 space-y-5">
            <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
              Major Technologies & Enterprise Stacks
            </h2>
            <div className="divide-y divide-slate-100">
              {data.majorTechnologies.map((tech) => (
                <div key={tech.name} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{tech.name}</h3>
                    <span className="text-xs font-mono text-[#0D6E7A] whitespace-nowrap">
                      {tech.adoptionStage}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{tech.relevance}</p>
                  <p className="text-xs text-slate-500 font-mono">Stack: {tech.examples}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: Challenges & Opportunities */}
      {activeTab === 'outlook' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <div className="surface-card p-6 lg:p-7 space-y-5">
            <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
              Key Industry Challenges
            </h2>
            <div className="space-y-5">
              {data.challengesOpportunities.challenges.map((ch) => (
                <div key={ch.title} className="space-y-1.5">
                  <div className="text-xs text-slate-500 font-mono">{ch.evidenceType}</div>
                  <h3 className="text-sm font-bold text-slate-900">{ch.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{ch.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-6 lg:p-7 space-y-5">
            <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
              Key Industry Opportunities
            </h2>
            <div className="space-y-5">
              {data.challengesOpportunities.opportunities.map((op) => (
                <div key={op.title} className="space-y-1.5">
                  <div className="text-xs text-[#0D6E7A] font-mono">{op.evidenceType}</div>
                  <h3 className="text-sm font-bold text-slate-900">{op.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{op.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
