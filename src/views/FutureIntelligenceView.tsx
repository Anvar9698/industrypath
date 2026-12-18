import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage.tsx';
import type { FutureScenarioItem, ModuleKey, SourceRecord } from '../types/intelligence.ts';

export interface FuturePayload {
  emergingTrends: {
    title: string;
    epistemicLabel: string;
    horizon: string;
    description: string;
    sourceCode: string;
  }[];
  regulatoryEconomicShifts: {
    title: string;
    type: string;
    epistemicLabel: string;
    impact: string;
    sourceCode: string;
  }[];
  scenarios: FutureScenarioItem[];
  risksOpportunities: {
    risks: { title: string; epistemicLabel: string; description: string }[];
    opportunities: { title: string; epistemicLabel: string; description: string }[];
  };
  sources: SourceRecord[];
}

interface FutureIntelligenceViewProps {
  data: FuturePayload;
  onNavigateModule: (module: ModuleKey, detailSlug?: string) => void;
}

type FutureTab = 'scenarios' | 'trends' | 'risks';

const FUTURE_TABS: { key: FutureTab; label: string }[] = [
  { key: 'scenarios', label: 'Future Scenarios' },
  { key: 'trends', label: 'Trends & Regulation' },
  { key: 'risks', label: 'Risks & Opportunities' },
];

const HORIZON_FILTERS = [
  'All Horizons',
  'Near-Term (1–2 Years)',
  'Medium-Term (3–5 Years)',
  'Long-Term (5+ Years)',
] as const;

export function FutureIntelligenceView({ data, onNavigateModule }: FutureIntelligenceViewProps) {
  const [activeTab, setActiveTab] = useState<FutureTab>('scenarios');
  const [horizonFilter, setHorizonFilter] = useState<string>('All Horizons');

  const filteredScenarios =
    horizonFilter === 'All Horizons'
      ? data.scenarios
      : data.scenarios.filter((sc) => sc.horizon === horizonFilter);

  const sourceByCode = new Map(data.sources.map((s) => [s.code, s]));

  return (
    <div className="space-y-8">
      {/* Header + Epistemic Clarity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch surface-card overflow-hidden">
        <div className="lg:col-span-7 p-7 lg:p-9 space-y-5">
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#0D6E7A] font-semibold">
              Module 2 · Future Intelligence · Malaysia Data & AI
            </p>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
              Structured Foresight, Never Unverified Hype
            </h1>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              Every outlook separates verifiable facts from evidence-based analysis and clearly
              labeled hypothetical scenarios—so you can plan your career with realistic judgment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
            <div className="space-y-1">
              <p className="font-bold text-slate-900">1. Verified Facts</p>
              <p className="text-slate-500">Enacted laws, NAIO launch, corporate announcements.</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-slate-900">2. Evidence Analysis</p>
              <p className="text-slate-500">Synthesis from TalentCorp, WEF, ILO, World Bank.</p>
            </div>
            <div className="space-y-1">
              <p className="font-bold text-slate-900">3. Future Scenarios</p>
              <p className="text-slate-500">Plausible paths with horizon & uncertainty notes.</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[210px] bg-slate-100">
          <EditorialImage
            src="/src/assets/images/future_ai_systems_visual_1797596742501.jpg"
            alt="Geometric smoked glass prisms and calibration rings representing structured foresight"
            fallbackTitle="Structured Foresight & Scenario Analysis"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Sub-Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl shadow-xs">
          {FUTURE_TABS.map((tab) => (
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

        {activeTab === 'scenarios' && (
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
            {HORIZON_FILTERS.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHorizonFilter(h)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  horizonFilter === h
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TAB 1: Structured Future Scenarios */}
      {activeTab === 'scenarios' && (
        <section className="space-y-6">
          {filteredScenarios.map((sc) => (
            <article key={sc.slug} className="surface-card p-6 lg:p-8 space-y-6">
              <div className="space-y-2 pb-5 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono">
                  <span className="font-semibold text-amber-800">{sc.epistemicCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{sc.horizon}</span>
                  <span aria-hidden="true">·</span>
                  <span>Confidence: {sc.confidenceLevel}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900">{sc.title}</h2>
                <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">{sc.summary}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-6 space-y-5">
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold text-slate-500">
                      Supporting Verified Evidence
                    </h3>
                    <ul className="space-y-2.5">
                      {sc.supportingEvidence.map((ev, idx) => (
                        <li key={idx} className="text-sm text-slate-700 leading-relaxed">
                          {ev.statement}{' '}
                          <a
                            href={ev.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0D6E7A] hover:underline"
                          >
                            ({ev.publisher} <ExternalLink className="w-3 h-3" />)
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-slate-100">
                    <h3 className="text-xs font-semibold text-slate-500">
                      Possible Industry Changes (Hypothetical)
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                      {sc.possibleIndustryChanges.map((ch, idx) => (
                        <li key={idx}>{ch}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1">
                    <h3 className="text-xs font-semibold text-slate-700">
                      Key Uncertainties & Conditions
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{sc.uncertaintyNote}</p>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5 lg:border-l lg:border-slate-100 lg:pl-8">
                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-slate-500">
                      Potential Effects on Occupations
                    </h3>
                    <div className="divide-y divide-slate-100">
                      {sc.occupationalEffects.map((ef) => (
                        <div
                          key={ef.roleSlug}
                          className="py-3 first:pt-0 flex items-start justify-between gap-3"
                        >
                          <div className="space-y-0.5">
                            <p className="text-sm font-bold text-slate-900">
                              {ef.roleTitle}{' '}
                              <span className="text-xs font-normal text-slate-400">
                                ({ef.isHypothesis ? 'Hypothesis' : 'Observed'})
                              </span>
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">{ef.effect}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onNavigateModule('careers', ef.roleSlug)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E7A] hover:underline whitespace-nowrap shrink-0 pt-0.5"
                          >
                            Role <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100">
                    <h3 className="text-xs font-semibold text-slate-500">
                      Potential Skill Implications
                    </h3>
                    <div className="space-y-2.5">
                      {sc.skillImplications.map((sk) => (
                        <div key={sk.skill} className="text-xs space-y-0.5">
                          <p className="font-bold text-slate-900">
                            {sk.skill}{' '}
                            <span className="font-mono font-medium text-[#0D6E7A]">
                              · {sk.direction}
                            </span>
                          </p>
                          <p className="text-slate-600 leading-relaxed">{sk.rationale}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* TAB 2: Trends & Regulatory Shifts */}
      {activeTab === 'trends' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <div className="surface-card p-6 lg:p-7 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
              Emerging Technology & Industry Trends
            </h2>
            <div className="divide-y divide-slate-100">
              {data.emergingTrends.map((tr) => {
                const src = sourceByCode.get(tr.sourceCode);
                return (
                  <div key={tr.title} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="text-xs text-slate-500 font-mono">
                      {tr.epistemicLabel} · {tr.horizon}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{tr.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{tr.description}</p>
                    {src && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E7A] hover:underline"
                      >
                        Source: {src.publisher} <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="surface-card p-6 lg:p-7 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
              Economic & Regulatory Changes in Malaysia
            </h2>
            <div className="divide-y divide-slate-100">
              {data.regulatoryEconomicShifts.map((shift) => {
                const src = sourceByCode.get(shift.sourceCode);
                return (
                  <div key={shift.title} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="text-xs text-slate-500 font-mono">
                      {shift.type} · {shift.epistemicLabel}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{shift.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{shift.impact}</p>
                    {src && (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D6E7A] hover:underline"
                      >
                        Reference: {src.publisher} <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: Risks & Opportunities */}
      {activeTab === 'risks' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <div className="surface-card p-6 lg:p-7 space-y-5">
            <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
              Potential Career & Market Risks
            </h2>
            <div className="space-y-5">
              {data.risksOpportunities.risks.map((risk) => (
                <div key={risk.title} className="space-y-1.5">
                  <p className="text-xs font-mono text-amber-800">{risk.epistemicLabel}</p>
                  <h3 className="text-sm font-bold text-slate-900">{risk.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{risk.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card p-6 lg:p-7 space-y-5">
            <h2 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-100">
              Strategic Opportunities for Graduates
            </h2>
            <div className="space-y-5">
              {data.risksOpportunities.opportunities.map((opp) => (
                <div key={opp.title} className="space-y-1.5">
                  <p className="text-xs font-mono text-[#0D6E7A]">{opp.epistemicLabel}</p>
                  <h3 className="text-sm font-bold text-slate-900">{opp.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{opp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
